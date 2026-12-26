<h1 align="center">Fadhlillah — Senior Backend Engineer | Java &amp; Spring Boot | AI Integration &amp; Agent Tooling</h1>

<div align="center">

[![Portfolio](https://img.shields.io/badge/Portfolio-fadhlillah2.github.io%2FBio-5ce1c6?style=for-the-badge&labelColor=0b0f17)](https://fadhlillah2.github.io/Bio/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=for-the-badge&labelColor=0b0f17)](https://www.linkedin.com/in/fadhlillah2)
[![Email](https://img.shields.io/badge/Email-Contact-D14836?style=for-the-badge&labelColor=0b0f17)](mailto:fadhlillah949699@gmail.com)
[![Build and deploy](https://img.shields.io/github/actions/workflow/status/fadhlillah2/Bio/deploy.yml?branch=main&style=for-the-badge&label=Build%20%26%20deploy&labelColor=0b0f17)](https://github.com/fadhlillah2/Bio/actions/workflows/deploy.yml)

</div>

<h3 align="center">Java/Spring Boot microservices at 2M+ requests/day · AI integration &amp; agent tooling</h3>

<p align="center"><img src="static/assets/img/og-cover.png" alt="Senior Backend Engineer profile: Java/Spring Boot, AI integration and agent tooling" width="900"></p>

---

## Professional Profile

Software Engineer with **6+ years** across banking, healthcare and fintech, targeting **Senior Backend Engineer / Software Engineer** roles. Java/Spring Boot is my core: at Danamon, I built and operated microservices serving **2M+ requests/day**. Current work at Fineksi covers document extraction, cross-document checks and financial-data pipelines with Node.js, Express, MySQL and React. Freelance work at FOX Asset covers multi-tenant Django REST Framework backends and release safeguards.

Alongside commercial work, I develop and maintain **AI-assisted engineering tooling**: multi-agent workflows, tool-calling and streaming adapters, and reproducible prompt evaluation for Claude Code and Codex. This is personal project work, separate from my employment history.

International remote roles preferred; open to hybrid in Jakarta (UTC+7). Not available for fully on-site roles. Also open to consulting.

**Highlights:**
- **2M+ requests/day at sub-200ms** — 12 Spring Boot microservices (hexagonal architecture), 500k+ daily transactions
- **48-hour reporting SLAs** — corporate reporting pipelines tuned (queries and caching) to meet them consistently
- **700% faster reports** — query tuning & materialized views on a healthcare platform (99.5% uptime, 100+ APIs)
- **Top 50, LLaMA Hackathon** — [High-Precision Contract Advisor RAG](https://github.com/fadhlillah2/llama-docs-auditor) (LangChain, ChromaDB, Groq, EasyOCR)

---

## Tech Stack

|                             |                                                                                                                     |
|-----------------------------|---------------------------------------------------------------------------------------------------------------------|
| **AI/LLM**                  | RAG (LangChain, ChromaDB), LLM integration (OpenAI, LLaMA, Groq), AI chatbots, Claude Code / Codex, agent orchestration, tool calling, prompt evaluation, Cursor AI |
| **Languages**               | Java, Python, JavaScript/TypeScript, Go                                                                             |
| **Backend**                 | Spring Boot, Django REST Framework, Quarkus, FastAPI, Flask, Node.js, Express.js                                                           |
| **Architecture**            | Microservices, REST, GraphQL, Event-driven architecture, Hexagonal Architecture                                     |
| **Databases**               | PostgreSQL, MySQL, Microsoft SQL Server, MongoDB, Redis                                                             |
| **Messaging & Integration** | Apache Kafka, RabbitMQ, gRPC, WebSocket                                                                             |
| **DevOps/Cloud**            | Docker, Kubernetes, Jenkins, CI/CD, GitHub Actions, Flyway, Maven, Git, AWS (ECS, ECR, EC2, S3), Azure                                   |
| **Security**                | OAuth 2.0, JWT, SSO, AES-256, OWASP Top 10                                                                          |

---

## About This Repo

Source of my portfolio site, live at **[fadhlillah2.github.io/Bio](https://fadhlillah2.github.io/Bio/)**. It is a fully prerendered SvelteKit site with a console theme that shifts between morning, dusk, and night looks (picked from the visitor's local time, switchable from the bottom-left control, or the menu on small screens on the home page), handwritten CSS, and progressive client-side enhancements. Fonts are self-hosted, icons are inline SVG, and production is deployed to GitHub Pages through GitHub Actions.

- [`src/routes/`](src/routes/) contains the home page, the Mario game route, and technical writeup routes.
- [`src/lib/components/`](src/lib/components/) contains the portfolio sections.
- [`src/lib/mario/`](src/lib/mario/) contains the Mario game engine, level data, graphics, and audio.
- [`static/`](static/) contains the stylesheet, fonts, images, metadata, and generated CV copies served as-is.
- [`cv/`](cv/) contains the canonical `.txt` sources and distributable PDFs for the full LinkedIn-mirror resume, recruiter/ATS one-pagers in English and Bahasa Indonesia, and consulting one-pagers. The current file for each use is listed in [`cv/README.md`](cv/README.md#current--which-file-do-i-send). The full mirror's text stays unchanged pending live LinkedIn confirmation.

## Local Development

The project uses Bun for dependency and script management, Vite for development and bundling, and SvelteKit's static adapter for production output.

```bash
bun install
bun run dev          # http://localhost:5173/Bio/
bun run check        # Svelte diagnostics
bun run cv:selftest  # CV parser checks
bun run build        # prerendered output in build/
bun run validate     # core checks + build + sky check; requires Chrome, Python 3, and pdftoppm (poppler-utils)
bun run validate:ci  # all checks, including browser acceptance; requires native Chrome, Python 3, and pdftoppm (poppler-utils)
bun run chat         # local dev backend for the chat widget (needs the opencode CLI; CHAT_MODEL overrides the model)
bun run chat:worker  # the deployable backend (worker/chat.ts) run locally; needs CHAT_API_URL + CHAT_API_KEY + CHAT_MODEL (an OpenAI-compatible endpoint) + CHAT_SIGNING_KEY; the per-caller daily quota applies here too (all local requests are one caller, 127.0.0.1) — override with CHAT_DAILY_PER_CALLER
```

## Super Mario Bros.

Play all 32 stages across eight worlds, from 1-1 through 8-4 and the princess ending, with connected bonus areas, warp zones, and castle mazes.

Play locally at `/Bio/games/mario/` after `bun run dev`, or open the Mario card on the portfolio. Use ←/→ or A/D to move, ↓/S to crouch or enter a pipe, ↑/W to climb or swim, Space/Z to jump, and Shift/X to run or fire. Enter starts/resumes, Esc/P pauses, and M mutes. Touch controls, pause, mute, and restart are beside the game. Leaving the game or hiding the tab pauses play.

Stage clears advance automatically; pause remains available during the transition and castle messages. The world and stage are shown above the game, and restarting begins a new run at 1-1.

Run `bun run check:mario` for level-data checks, simulation regressions, and an ordinary-control replay through all 32 stages to the princess ending. The replay verifies source hashes, stage order, clear events, and recorded state at stage boundaries. Run `bun run check:mario:browser` after building for keyboard, touch, lifecycle, and browser gameplay checks. Focused scene fixtures are separate from ordinary-control playthrough evidence.

## Quality Gates

`bun run validate:ci` is the gate for the site. The full gate must run on Linux, as it does in CI. It covers:

- **Browser tests in real Chrome:** print output, mobile-menu keyboard behavior, contact-form outcomes (success, rejection, and network failure), and the no-JavaScript paths, plus a smoke test of the built site.
- **Contrast floors:** 4.5:1 for text in all three looks (one documented exception: the night look's `muted` on `ink-3` token pair, used by the terminal title among others, held at its accepted 4.41:1) and 3:1 for the border of the contact-form fields and the chat input.
- **CV integrity:** each committed PDF is checked against its `.txt` source for identical wording, clickable links, and page fit.
- **Code health:** Svelte diagnostics, self-tests for the checkers and the chat guard, a freshness check on the chat worker bundle, and the production build.
- **Sky rendering:** the hero sky is drawn with WebGL in headless Chrome.
- **Mario game:** level data, simulation regressions, the full-campaign replay, and gameplay in real Chrome.
- **Open Graph cards:** the cards render in Chrome, and their headlines and some supporting text are checked against the components they mirror.

Pushes to `main` run the gate before deploying ([`deploy.yml`](.github/workflows/deploy.yml)). Pull requests run the same gate through [`ci.yml`](.github/workflows/ci.yml), which deploys nothing and reads no secret. The chat worker deploy has its own, narrower gate (see Deployment below).

## Deployment

The chat backend (`worker/` — a Cloudflare Worker that calls the provider API directly, with no
opencode CLI and no personal credential file on a public host) is deployed automatically by
[`.github/workflows/deploy-worker.yml`](.github/workflows/deploy-worker.yml) whenever a push to
`main` touches the worker bundle or its grounding sources (the resume, the agent definition, the
site components the facts are quoted from). Two gates run before the deploy step:
`bun run chat:worker:build --check` (generated bundle matches its sources) and
`bun scripts/chat-proxy-selftest.ts` (the guard selftest). Production provider: Cloudflare Workers AI,
model `@cf/google/gemma-4-26b-a4b-it`, through the worker's `AI` binding, so there is no provider key
(see `worker/wrangler.toml`).

One-time setup — the secrets and the KV namespace live in your accounts, not in this repo:

- GitHub repo secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `CHAT_SIGNING_KEY`
  (`openssl rand -hex 32`). The action copies `CHAT_SIGNING_KEY` to Cloudflare on every deploy; its
  preflight step fails with `::error::` naming anything missing.
- Create the KV namespace once (`cd worker && bunx wrangler kv namespace create CHAT_KV`) and
  paste the id into `worker/wrangler.toml`.

A private instance that also wants the optional access token sets it by hand —
`bunx wrangler secret put CHAT_TOKEN` (32+ characters) — deliberately not part of the action's
`secrets:` list, because the public page cannot hold a secret.

What actually bounds spending: the free Workers AI allocation of 10,000 neurons per day (on the
Workers Free plan requests past it fail; on Workers Paid they are billed) on top of the worker's own
daily quotas (130 answers global, 20 per caller) and the edge rate limit (about 5 per minute per
caller, meaning an IPv4 address or an IPv6 /64, counted per Cloudflare location).

Kill switch: empty `PROD_ENDPOINT` in `src/lib/chat.js` and rebuild, or delete the worker — the
widget's probe fails and the widget disappears with no errors. Production endpoint:
`https://bio-chat.fadhlillah2.workers.dev`.

If the endpoint is being abused, emptying `PROD_ENDPOINT` is not enough: the worker still answers
direct requests. Set `CHAT_DAILY_MAX = "0"` in
`worker/wrangler.toml` and deploy; `/chat` then returns 503 before calling the provider, while the
widget stays visible and shows the daily-limit message. If you delete the worker, also disable the
`deploy-worker.yml` workflow, because a push to `main` that touches its trigger paths deploys the
worker again.

Pushes to `main` also run [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), build
the static site, and deploy the resulting `build/` artifact. The repository's Pages source must be
set to **GitHub Actions**; branch publishing is incompatible because the repository root contains
source files rather than generated HTML.

## Contact

- **Email:** [fadhlillah949699@gmail.com](mailto:fadhlillah949699@gmail.com)
- **LinkedIn:** [linkedin.com/in/fadhlillah2](https://www.linkedin.com/in/fadhlillah2)
- **WhatsApp:** [+62 851-5704-3131](https://wa.me/6285157043131)
- **LeetCode:** [leetcode.com/orion_omniscient](https://leetcode.com/orion_omniscient)

International remote roles preferred; open to hybrid in Jakarta and consulting. Not available for fully on-site roles.
