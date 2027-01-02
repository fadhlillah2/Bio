# Fadhlillah's portfolio site

This is the source of my portfolio site, live at [fadhlillah2.github.io/Bio](https://fadhlillah2.github.io/Bio/). It is a prerendered SvelteKit site with handwritten CSS, deployed to GitHub Pages, plus a small Cloudflare Worker that answers questions about my CV.

## About me

I am a software engineer with 6+ years across banking, healthcare and fintech, open to work as a Senior Backend Engineer / Software Engineer. Java/Spring Boot is my core: at Bank Danamon, I built and operated microservices serving 2M+ requests/day. My current work at Fineksi covers document extraction, cross-document checks and financial-data pipelines, and my freelance work at FOX Asset covers multi-tenant Django REST Framework backends. I prefer international remote roles and am open to hybrid in Jakarta (UTC+7) and to consulting, but not to fully on-site roles. The details are on [the site](https://fadhlillah2.github.io/Bio/), and [cv/README.md](cv/README.md#current--which-file-do-i-send) lists the current CV files.

## Layout

- [src/routes/](src/routes/): the home page, the Mario game and two technical writeups
- [src/lib/components/](src/lib/components/): the sections of the home page
- [src/lib/mario/](src/lib/mario/): the Mario engine, level data, graphics and audio
- [static/](static/): stylesheet, fonts, images and metadata, served as they are; `static/cv/` is copied from `cv/` by the dev and build scripts
- [cv/](cv/): the `.txt` source and PDF of each CV
- [worker/](worker/): the chat backend
- [scripts/](scripts/): checks, the Open Graph card renderer, the local chat backends, and the chat code shared with the worker

The site has morning, dusk and night looks. The first one shown depends on the visitor's local time, and the visitor can switch.

## Local development

You need [Bun](https://bun.sh).

```bash
bun install
bun run dev          # http://localhost:5173/Bio/
bun run check        # Svelte diagnostics
bun run cv:selftest  # CV parser checks, also needs Python 3
bun run build        # prerendered output in build/
bun run validate     # core checks, build and sky check
bun run validate:ci  # everything CI runs, including the browser tests
```

`validate` and `validate:ci` also need Chrome, Python 3 and `pdftoppm` (from poppler-utils). `validate:ci` needs a native Chrome; Windows Chrome through WSL does not work.

The chat widget only appears when a backend answers. There are two ways to run one locally:

- `bun run chat` uses the opencode CLI. Set `CHAT_MODEL` to change the model.
- `bun run chat:worker` runs the deployable backend, `worker/chat.ts`. It needs `CHAT_API_URL`, `CHAT_API_KEY` and `CHAT_MODEL` for an OpenAI-compatible endpoint, plus `CHAT_SIGNING_KEY`. It listens on port 4318, so open `http://localhost:5173/Bio/?chat=http://127.0.0.1:4318` to point the widget at it. All local requests count as one caller, so the daily limit per caller applies to the whole run; raise it with `CHAT_DAILY_PER_CALLER`.

## Mario

The game has 32 stages, from 1-1 to 8-4 and the princess ending, with bonus areas, warp zones and castle mazes. Open the Mario card on the site, or `/Bio/games/mario/` after `bun run dev`.

| Key | Action |
| --- | --- |
| Left/right arrow or A/D | Move |
| Down arrow or S | Crouch, enter a pipe |
| Up arrow or W | Climb, swim |
| Space or Z | Jump |
| Shift or X | Run, fire |
| Enter | Start, resume |
| Esc or P | Pause |
| M | Mute |

There are touch controls and pause, mute and restart buttons next to the game. It pauses when you leave the game or hide the tab. The next stage starts by itself after a clear, and restarting begins again at 1-1.

`bun run check:mario` checks the level data, runs the simulation tests and replays a recorded run through all 32 stages using only normal controls. The recording is tied to the hashes of `engine.js`, `enemies.js`, `world.js`, `levels.js` and `level-data.js`, so changing any of them fails the replay until `scripts/fixtures/mario-campaign-inputs.json` is recorded again.

`bun run check:mario:browser` tests keyboard, touch, pausing and gameplay in Chrome. Run `bun run build` first. Some of its scenes are set up directly, so it does not replace the full replay.

## Checks

`bun run validate:ci` runs on every pull request ([ci.yml](.github/workflows/ci.yml), which deploys nothing and reads no secret) and again on `main` before the site is deployed. Run the full set on Linux, as CI does. It covers:

- Chrome tests of print output, the mobile menu by keyboard, the contact form (success, rejection and network failure) and the page without JavaScript, plus a smoke test of the built site.
- Contrast in all three looks: at least 4.5:1 for text and 3:1 for the borders of the contact form fields and the chat input. One pair is accepted below that: `muted` on `ink-3` in the night look, used by the terminal title among others, at 4.41:1.
- Each current CV PDF: the same wording and clickable links as its `.txt` source, and no more pages than allowed (two for the full resume, one for the others).
- Svelte diagnostics, self-tests of the checkers and the chat guard, whether the generated chat bundle is up to date, and the production build.
- The WebGL sky on the home page, drawn in headless Chrome.
- Mario: the level data, simulation tests, full replay and browser tests described above.
- The Open Graph cards: they must render, and their headlines and some of the supporting text must match the pages they describe.

## Deployment

### Site

A push to `main` runs [deploy.yml](.github/workflows/deploy.yml), which validates, builds and publishes `build/`. The Pages source in the repository settings must be "GitHub Actions". Publishing from a branch does not work, because the repository root holds source files and not the generated HTML.

### Chat worker

[deploy-worker.yml](.github/workflows/deploy-worker.yml) deploys `worker/` when a push to `main` touches the worker, this workflow, the chat scripts it is built from, or the text it answers from (the full resume, the agent definition and the site components the facts are quoted from). It can also be started by hand. Before deploying it checks that the secrets and the KV id are set, then runs only `bun run chat:worker:build --check`, which confirms the generated bundle matches its sources, and `bun scripts/chat-proxy-selftest.ts`, which tests the chat guard.

In production the worker uses Cloudflare Workers AI through its `AI` binding, with the model `@cf/google/gemma-4-26b-a4b-it`, so there is no provider key. The settings are in [worker/wrangler.toml](worker/wrangler.toml).

A new setup needs three things:

1. The GitHub repository secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` and `CHAT_SIGNING_KEY` (generate the last one with `openssl rand -hex 32`). The workflow stops and names the secret if one is missing, and copies `CHAT_SIGNING_KEY` to Cloudflare on every deploy.
2. A KV namespace. Create it with `cd worker && bunx wrangler kv namespace create CHAT_KV` and paste its id into `worker/wrangler.toml`.
3. The addresses. Set `PROD_ENDPOINT` in `src/lib/chat.js` to the worker's URL and `CHAT_ORIGINS` in `worker/wrangler.toml` to the site's origin.

A private instance can also require an access token of 32 or more characters. Set it by hand in `worker/` with `bunx wrangler secret put CHAT_TOKEN`. The workflow leaves it out on purpose, because a public page cannot hold a secret.

### Chat limits

- The worker allows about 5 questions per minute per caller, counted per Cloudflare location. A caller is an IPv4 address or an IPv6 /64.
- It aims for at most 20 answers per caller and 130 in total per day. These counters are not exact: many requests arriving at once can go past them.
- Workers AI includes 10,000 free neurons per day. Past that, requests fail on the Workers Free plan and are billed on Workers Paid.

### Turning the chat off

To hide the widget, empty `PROD_ENDPOINT` in [src/lib/chat.js](src/lib/chat.js) and push to `main` so the site is rebuilt and deployed. The worker at `https://bio-chat.fadhlillah2.workers.dev` still answers direct requests after that.

To stop answers, for example during abuse, set `CHAT_DAILY_MAX = "0"` in `worker/wrangler.toml` and deploy. `/chat` then returns 503 without calling the provider, and the widget stays visible with a daily-limit message.

Deleting the worker does both. Disable the `deploy-worker.yml` workflow as well, or the next matching push to `main` deploys the worker again.

## Contact

- Email: [fadhlillah949699@gmail.com](mailto:fadhlillah949699@gmail.com)
- LinkedIn: [linkedin.com/in/fadhlillah2](https://www.linkedin.com/in/fadhlillah2)
- WhatsApp: [+62 851-5704-3131](https://wa.me/6285157043131)
- LeetCode: [leetcode.com/orion_omniscient](https://leetcode.com/orion_omniscient)
