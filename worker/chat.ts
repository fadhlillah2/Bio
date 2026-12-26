/**
 * Public chat backend: browser → this worker → Workers AI, through the AI binding.
 *
 * The alternative, hosting scripts/chat-proxy.ts, would put the opencode CLI and the author's
 * personal `auth.json` — every provider credential at once — on a public machine. Here there is no
 * provider key at all; use is bounded by the Workers AI allocation (Workers Free only: Paid bills
 * the excess) plus this worker's daily quotas and the edge rate limit. Setting CHAT_API_URL (with
 * CHAT_API_KEY) sends the same prompt to an OpenAI-compatible endpoint instead: the local runner
 * needs that, and it is the way back.
 * There is no CLI, so there is also no tool-capable agent to fall back to: the assistant's rules
 * travel as a system message and the model has no tools at all.
 *
 * Deploy: .github/workflows/deploy-worker.yml deploys automatically on push to main (after the
 * content-check and selftest gates) once the GitHub secrets and the KV id are in place. The manual
 * path below remains the fallback (you run these; they touch your account, not this repo):
 *   cd worker && bunx wrangler kv namespace create CHAT_KV      # paste the id into wrangler.toml
 *   bunx wrangler secret put CHAT_SIGNING_KEY                   # openssl rand -hex 32
 *   bunx wrangler deploy
 * Then set PROD_ENDPOINT in src/lib/chat.js to the worker URL and CHAT_ORIGINS to the site origin.
 */
import {
  assertStrongSecret,
  buildPrompt,
  callerKey,
  clampReply,
  importSigningKey,
  MAX_BODY_BYTES,
  newNonce,
  normalizeTurns,
  numberEnv,
  originAllowed,
  resolveOrigins,
  signReply,
  tokenMatches,
  utcDay
} from '../scripts/chat-core.ts';
import { CV, RULES, SITE_FACTS } from './content.generated.ts';

/** Cloudflare's rate limiting binding: approximate, counted per Cloudflare location. */
interface RateLimiter {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

/** The one Workers AI method used here. */
interface AiBinding {
  run(model: string, input: unknown, options?: { signal?: AbortSignal }): Promise<unknown>;
}

export interface Env {
  AI?: AiBinding;
  CHAT_API_KEY?: string;
  CHAT_SIGNING_KEY: string;
  CHAT_ORIGINS: string;
  CHAT_API_URL?: string;
  CHAT_MODEL?: string;
  CHAT_TOKEN?: string;
  CHAT_RATE_PER_MIN?: string;
  CHAT_DAILY_MAX?: string;
  CHAT_DAILY_PER_CALLER?: string;
  CHAT_KV?: KVNamespace;
  RATE_LIMITER?: RateLimiter;
}

const ANSWER_TIMEOUT_MS = 60_000;
const MAX_ANSWER_TOKENS = 700;
// Every turn sent is paid for again on each question, out of a fixed daily allocation.
const PROMPT_TURNS = 5;

/**
 * A day counter on KV, and only a counter.
 *
 * It is NOT a hard cap: KV is read-then-write, so a concurrent burst all reads the same old value
 * and every writer stores it + 1 — an adversarial burst was measured passing 40 requests while
 * the counter moved by one. Per-caller limiting therefore uses the edge rate limiter above, and
 * the real ceiling is the Workers AI allocation, on Workers Free only (Paid bills the excess). This
 * bounds the ordinary case and gives the widget a polite way to stop.
 */
async function countDay(kv: KVNamespace, key: string, limit: number): Promise<boolean> {
  const used = Number((await kv.get(key)) || 0);
  if (used >= limit) return false;
  await kv.put(key, String(used + 1), { expirationTtl: 172_800 });
  return true;
}

const json = (body: unknown, status: number, headers: Record<string, string>) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', ...headers } });

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get('origin');
    const { pathname } = new URL(request.url);
    const origins = resolveOrigins(env.CHAT_ORIGINS || '', false);

    const cors: Record<string, string> = originAllowed(origin, origins)
      ? {
          'access-control-allow-origin': origin as string,
          'access-control-allow-headers': 'authorization, content-type',
          vary: 'Origin'
        }
      : {};

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (pathname !== '/health' && (pathname !== '/chat' || request.method !== 'POST')) {
      return json({ error: 'not found' }, 404, cors);
    }
    if (!originAllowed(origin, origins)) return json({ error: 'origin not allowed' }, 403, cors);

    // Checked before /health answers, so a half-configured deployment reads as down: the widget
    // probes /health first and stays unrendered rather than offering a box that cannot answer.
    let perMin: number;
    let dailyMax: number;
    let dailyPerCaller: number;
    try {
      if (!env.CHAT_KV) throw new Error('CHAT_KV binding is missing');
      if (!env.CHAT_API_URL && !env.AI) throw new Error('AI binding is missing');
      if (env.CHAT_API_URL && !env.CHAT_API_KEY) throw new Error('CHAT_API_KEY is missing');
      assertStrongSecret('CHAT_SIGNING_KEY', env.CHAT_SIGNING_KEY || '');
      if (env.CHAT_TOKEN) assertStrongSecret('CHAT_TOKEN', env.CHAT_TOKEN);
      perMin = numberEnv('CHAT_RATE_PER_MIN', env.CHAT_RATE_PER_MIN, 5);
      dailyMax = numberEnv('CHAT_DAILY_MAX', env.CHAT_DAILY_MAX, 130);
      dailyPerCaller = numberEnv('CHAT_DAILY_PER_CALLER', env.CHAT_DAILY_PER_CALLER, 20);
    } catch (e) {
      console.error(`refusing to serve: ${(e as Error).message}`);
      return json({ error: 'The assistant is not configured.' }, 503, cors);
    }

    const model = env.CHAT_MODEL || '@cf/google/gemma-4-26b-a4b-it';
    if (pathname === '/health') return json({ ok: true, model }, 200, cors);

    // Set by the Cloudflare edge, not by the caller — unlike x-forwarded-for, which a client can
    // simply invent to get a fresh rate-limit bucket per request.
    const caller = callerKey(request.headers.get('cf-connecting-ip') || 'unknown');
    try {
      if (env.RATE_LIMITER) {
        if (!(await env.RATE_LIMITER.limit({ key: caller })).success) {
          return json({ error: `Too many questions — up to ${perMin} per minute.` }, 429, cors);
        }
      } else if (!(await countDay(env.CHAT_KV, `rate:${caller}:${Math.floor(Date.now() / 60_000)}`, perMin))) {
        // Local fallback only; the deployment uses the binding above, which is itself approximate.
        return json({ error: `Too many questions — up to ${perMin} per minute.` }, 429, cors);
      }
    } catch {
      return json({ error: 'The assistant is temporarily unavailable. Please try again later.' }, 503, cors);
    }

    if (env.CHAT_TOKEN && !(await tokenMatches(request.headers.get('authorization'), env.CHAT_TOKEN))) {
      console.warn(`rejected an unauthorized request from ${caller}`);
      return json({ error: 'unauthorized' }, 401, cors);
    }

    // Refused on the declared length, before a byte is buffered or parsed.
    if (Number(request.headers.get('content-length') || 0) > MAX_BODY_BYTES) {
      return json({ error: 'request too large' }, 413, cors);
    }

    const signingKey = await importSigningKey(new TextEncoder().encode(env.CHAT_SIGNING_KEY));

    let messages;
    try {
      let text = '';
      const reader = request.body?.getReader();
      if (reader) {
        const decoder = new TextDecoder();
        let bytes = 0;
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            bytes += value.byteLength;
            if (bytes > MAX_BODY_BYTES) {
              // A failed or stalled cancellation must not replace the 413 response.
              void reader.cancel().catch(() => {});
              return json({ error: 'request too large' }, 413, cors);
            }
            text += decoder.decode(value, { stream: true });
          }
          text += decoder.decode();
        } finally {
          reader.releaseLock();
        }
      }
      const body = JSON.parse(text) as { messages?: unknown };
      messages = await normalizeTurns(body.messages, signingKey, () =>
        console.warn(`dropped an unsigned assistant turn from ${caller}`));
    } catch (e) {
      return json({ error: `bad request: ${(e as Error).message}` }, 400, cors);
    }

    // Charged only once a run is about to start, so malformed bodies cannot burn the day. The
    // per-caller quota is charged first: a caller past their own allowance is turned away without
    // also spending the budget every other caller shares.
    try {
      if (!(await countDay(env.CHAT_KV, `caller:${utcDay(Date.now())}:${caller}`, dailyPerCaller))) {
        return json({ error: "You have reached today's question limit. Please use the contact section." }, 429, cors);
      }
      if (!(await countDay(env.CHAT_KV, `day:${utcDay(Date.now())}`, dailyMax))) {
        return json({ error: 'The assistant has reached its daily limit. Please use the contact section.' }, 503, cors);
      }
    } catch {
      return json({ error: 'The assistant is temporarily unavailable. Please try again later.' }, 503, cors);
    }

    try {
      const input = {
        max_tokens: MAX_ANSWER_TOKENS,
        temperature: 0.2,
        messages: [
          { role: 'system', content: RULES },
          { role: 'user', content: buildPrompt(CV, SITE_FACTS, messages.slice(-PROMPT_TURNS), newNonce()) }
        ]
      };
      const signal = AbortSignal.timeout(ANSWER_TIMEOUT_MS);
      let data: any;
      if (env.CHAT_API_URL) {
        // Parsed inside the try: a malformed CHAT_API_URL must surface as the same 502 as any other
        // provider failure, not as an uncaught TypeError after the day's quotas were already spent.
        const endpoint = `${env.CHAT_API_URL.replace(/\/+$/, '')}/chat/completions`;
        // bigmodel-only: GLM burns the 700-token budget on reasoning unless disabled; other endpoints reject the parameter.
        const bigmodel = new URL(endpoint).hostname.endsWith('bigmodel.cn');
        const upstream = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            authorization: `Bearer ${env.CHAT_API_KEY}`,
            // The OpenCode Go gateway refuses a request without a session header (400 MissingSessionID);
            // it only routes, any stable value works.
            'x-opencode-session': 'bio-chat'
          },
          body: JSON.stringify({ model, ...input, ...(bigmodel && { thinking: { type: 'disabled' } }) }),
          signal
        });

        if (!upstream.ok) {
          // The provider's body can echo request details; only the status crosses back.
          console.error(`provider answered ${upstream.status}`);
          return json({ error: 'The model did not answer.' }, 502, cors);
        }
        data = await upstream.json();
      } else {
        // Thinking is on by default for this model and would burn the 700-token budget.
        data = await env.AI!.run(model, { ...input, chat_template_kwargs: { enable_thinking: false } }, { signal });
      }

      // `content` only: reasoning models also return `reasoning_content`, which is thinking aloud
      // and not an answer anyone should be shown. Clamped to the same length the transcript keeps,
      // so the tag below still verifies when the turn comes back.
      const choice = data?.choices?.[0];
      const content = choice?.message?.content;
      if (choice?.finish_reason === 'length' || typeof content !== 'string' || !content.trim()) {
        console.error('provider returned no complete answer');
        return json({ error: 'The model did not answer.' }, 502, cors);
      }
      const reply = clampReply(content.trim());
      // Token counts only (never request or reply text): the per-answer bill and cache hits, for the operator.
      console.log(`answered · usage ${JSON.stringify(data?.usage ?? null)}`);

      return json({ reply, sig: await signReply(reply, signingKey), model }, 200, cors);
    } catch (e) {
      // Leading code only (Workers AI 3036: daily neurons used up); the message can echo request details.
      console.error('provider call failed:', (e as Error).name, /^\d+/.exec((e as Error).message)?.[0] ?? '');
      return json({ error: 'The model did not answer.' }, 502, cors);
    }
  }
};
