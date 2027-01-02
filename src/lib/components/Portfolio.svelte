<script>
  import { base } from "$app/paths";
</script>

    <!-- ======= Portfolio ======= -->
    <section id="portfolio" class="portfolio">
      <div class="wrap">

        <header class="section-head">
          <p class="section-index">03 &mdash; Selected Work</p>
          <h2>Project Showcase</h2>
          <p class="section-deck">Commercial work and personal projects. Some include a link to the source code.</p>
        </header>

        <article class="flagship" data-reveal>
          <div class="flagship-body">
            <p class="flagship-badge">Commercial work &middot; Java and Spring Boot</p>
            <h3 class="flagship-title">Bank Danamon: Reconciliation, Reporting and Approvals</h3>
            <p class="flagship-desc">I built and operated 12 Spring Boot microservices serving 2M+ requests/day at sub-200ms response times, with 500k+ daily transactions.</p>
            <p class="flagship-result">Built and maintained iRecon, the bank's central reconciliation engine for corporate transaction data.</p>
            <p class="flagship-result">Automated daily reconciliation and reporting: 10 report formats, including SWIFT MT940/942/950, sent to corporate clients.</p>
            <p class="flagship-result">Shipped the Financial Supply Chain modules: integration with core-banking middleware, maker-checker approval, access management and a full audit trail.</p>
            <ul class="tag-row">
              <li>Java</li><li>Spring Boot</li><li>Hexagonal architecture</li><li>SWIFT MT940</li><li>OAuth 2.0 / JWT</li>
            </ul>
            <div class="flagship-cta">
              <a href="#resume" class="btn btn-ghost btn-sm">See my work experience</a>
            </div>
          </div>
        </article>

        <article class="flagship" data-reveal>
          <div class="flagship-body">
            <p class="flagship-badge">Commercial delivery &middot; Freelance backend engineering</p>
            <h3 class="flagship-title">FOX Asset: Project Management Backend</h3>
            <p class="flagship-desc">I built the Project Management backend for FOX Asset, a multi-tenant asset management and maintenance SaaS. The module covers Kanban and timeline views, and analytics that compare planned with actual progress (S-Curve).</p>
            <p class="flagship-result">Project Management backend: <strong>21 REST endpoints &middot; 10 models &middot; 180+ unit tests</strong>.</p>
            <div class="flagship-cta">
              <a href={base + "/writeups/fox-asset-project-management"} class="btn btn-solid btn-sm">Read the delivery case</a>
              <a href="#services" class="btn btn-ghost btn-sm">Explore services</a>
            </div>
          </div>
        </article>

        <article class="flagship" data-reveal>
          <div class="flagship-body">
            <p class="flagship-badge">Commercial work &middot; Software engineering</p>
            <h3 class="flagship-title">Fineksi — Financial Document Processing</h3>
            <p class="flagship-desc">I work on software that reads company documents, checks them against each other and helps analysts review them.</p>
            <p class="flagship-result">Document extraction, resumable uploads, cross-document checks and analyst review for corporate onboarding.</p>
            <p class="flagship-result">Pipelines that calculate financial ratios by company and industry from financial statements.</p>
            <ul class="tag-row">
              <li>Node.js</li><li>Express</li><li>MySQL</li><li>React</li>
            </ul>
          </div>
        </article>

        <article class="flagship" data-reveal>
          <div class="flagship-body">
            <p class="flagship-badge">Personal project &middot; AI-assisted engineering</p>
            <h3 class="flagship-title">AI Integration &amp; Agent Tooling</h3>
            <p class="flagship-desc">I develop and maintain tools for Claude Code and Codex: workflows that plan, build, test and review code changes, an adapter between the two that translates tool calls and streams responses, and prompt A/B tests that run both versions on the same frozen cases.</p>
            <ul class="tag-row"><li>Python</li><li>JavaScript</li><li>Claude Code / Codex</li><li>Agent orchestration</li><li>Tool calling</li><li>SSE</li><li>Prompt evaluation</li></ul>
          </div>
        </article>

        <!-- Public project: source and implementation limits are linked below. -->
        <article class="flagship" data-reveal>
          <div class="flagship-body">
            <p class="flagship-badge">Top 50 &middot; Meta Llama Hackathon 2025 &middot; Hacktiv8 Indonesia</p>
            <h3 class="flagship-title">Contract Advisor RAG</h3>
            <p class="flagship-desc">Ask questions about a contract in Indonesian or English. Upload a PDF, a DOCX or text file, or a photo; the app extracts the text, finds the relevant passages and answers from them. The project started from eyaya/High-Precision-Contract-Advisor-RAG on GitHub. I added image OCR, hybrid search, sessions, and the move from OpenAI to Groq.</p>
            <ul class="tag-row">
              <li>RAG</li><li>LangChain</li><li>ChromaDB embeddings</li><li>Groq · Llama 3.3 70B</li><li>EasyOCR</li><li>Flask</li><li>Next.js / TypeScript</li>
            </ul>
            <div class="flagship-cta">
              <a href={base + "/writeups/hybrid-retrieval"} class="btn btn-solid btn-sm">Read the writeup</a>
              <a href="https://github.com/fadhlillah2/llama-docs-auditor" class="btn btn-ghost btn-sm" target="_blank" rel="noopener" aria-label="View the Contract Advisor RAG source on GitHub (opens in new tab)">View source <svg class="ico" aria-hidden="true"><use href="#i-arrow-out"/></svg></a>
              <span class="flagship-cred">Credential ID 032/H8/META/XI/2025</span>
            </div>
          </div>
          <div class="flagship-term" aria-hidden="true">
            <div class="term-bar"><span class="term-dot term-dot-r"></span><span class="term-dot term-dot-y"></span><span class="term-dot term-dot-g"></span><span class="term-title">contract-advisor</span></div>
            <pre class="flagship-code" tabindex="-1"><code><span class="tmut">&gt;</span> <span class="ts">"Apa kewajiban para pihak dalam kontrak?"</span>
<span class="tmut">ocr:</span>   easyocr(en, id)
<span class="tmut">chunks:</span> hybrid &middot; exact clause match
<span class="tmut">model:</span> groq &middot; llama-3.3-70b-versatile
<span class="tc">&#10003;</span> answer from retrieved contract clauses</code></pre>
          </div>
        </article>

        <!-- Backend systems card: real Go artifact, facts from the repo README -->
        <article class="flagship" data-reveal>
          <div class="flagship-body">
            <p class="flagship-badge">Backend systems &middot; Go</p>
            <h3 class="flagship-title">Rate Limiter in Go</h3>
            <p class="flagship-desc">A rate limiter in Go that works as a library, as net/http middleware, or through a small demo server. It has fixed window, sliding window log and token bucket algorithms in memory, plus a Redis limiter that shares request counts between instances. Tests and race checks passed in CI; Redis tests use miniredis.</p>
            <ul class="tag-row">
              <li>Go</li><li>Redis &middot; Lua</li><li>HTTP middleware</li><li>Docker</li><li>Race checks</li>
            </ul>
            <div class="flagship-cta">
              <a href="https://github.com/fadhlillah2/rate-limiter-project-go" class="btn btn-ghost btn-sm" target="_blank" rel="noopener" aria-label="View the Rate Limiter source on GitHub (opens in new tab)">View source <svg class="ico" aria-hidden="true"><use href="#i-arrow-out"/></svg></a>
              <a href="https://github.com/fadhlillah2/rate-limiter-project-go/actions/runs/35127882994" class="plain-link" target="_blank" rel="noopener" aria-label="See the test run for commit cb4bced on GitHub (opens in new tab)">See the test run</a>
            </div>
          </div>
          <div class="flagship-term" aria-hidden="true">
            <div class="term-bar"><span class="term-dot term-dot-r"></span><span class="term-dot term-dot-y"></span><span class="term-dot term-dot-g"></span><span class="term-title">rate-limiter</span></div>
            <pre class="flagship-code" tabindex="-1"><code><span class="tmut">test:</span> loopback HTTP &middot; fixed window
<span class="tmut">requests 1&ndash;5:</span> <span class="tc">200 OK</span>
<span class="tmut">request 6:</span>    <span class="tm">429 Too Many Requests</span>
<span class="tmut">Retry-After:</span> 1
<span class="tc">&#10003;</span> integration test passed</code></pre>
          </div>
        </article>

        <!-- Games and interactive experiments: compact grid; each card links its live build -->
        <div class="games" data-reveal>
          <h3 class="games-head">Games &amp; interactive experiments</h3>
          <ul class="games-grid">
            <li class="game-card">
              <img src={base + "/assets/img/gunung-arunika.jpg"} alt="" loading="lazy" decoding="async" width="1200" height="675" />
              <div class="game-body">
                <p class="flagship-badge">Interactive experiment &middot; WebGL2</p>
                <h4 class="game-title">Gunung Arunika</h4>
                <p class="game-desc">An open-world ski mountain built with Three.js on real Swiss elevation data. Ride the lifts, enter races, and ski the terrain park. Needs a desktop with a keyboard. The first load is about 75 MB.</p>
                <div class="flagship-cta">
                  <a href="https://fadhlillah2.github.io/ski-open-world/" class="btn btn-solid btn-sm" target="_blank" rel="noopener" aria-label="Play the Gunung Arunika demo (opens in new tab)">Play the demo</a>
                  <a href="https://github.com/fadhlillah2/ski-open-world" class="btn btn-ghost btn-sm" target="_blank" rel="noopener" aria-label="View the Gunung Arunika source on GitHub (opens in new tab)">View source <svg class="ico" aria-hidden="true"><use href="#i-arrow-out"/></svg></a>
                </div>
              </div>
            </li>
            <li class="game-card">
              <img src={base + "/assets/img/mario.png"} alt="" loading="lazy" decoding="async" width="1200" height="675" />
              <div class="game-body">
                <p class="flagship-badge">Browser game &middot; Canvas 2D</p>
                <h4 class="game-title">Super Mario Bros.</h4>
                <p class="game-desc">Play 32 stages across eight worlds, from 1-1 through 8-4 and the princess ending.</p>
                <div class="flagship-cta">
                  <a href={base + "/games/mario/"} class="btn btn-solid btn-sm">Play Mario</a>
                </div>
              </div>
            </li>
            <li class="game-card">
              <img src={base + "/assets/img/luma-run.png"} alt="" loading="lazy" decoding="async" width="1200" height="675" />
              <div class="game-body">
                <p class="flagship-badge">Original game &middot; Canvas 2D</p>
                <h4 class="game-title">Luma Run — an original 2D platformer</h4>
                <p class="game-desc">An original pixel-art platformer: guide a courier across three relaxed levels to light a beacon.</p>
                <div class="flagship-cta">
                  <a href="https://fadhlillah2.github.io/luma-run/" class="btn btn-solid btn-sm" target="_blank" rel="noopener" aria-label="Play the Luma Run demo (opens in new tab)">Play the demo</a>
                  <a href="https://github.com/fadhlillah2/luma-run" class="btn btn-ghost btn-sm" target="_blank" rel="noopener" aria-label="View the Luma Run source on GitHub (opens in new tab)">View source <svg class="ico" aria-hidden="true"><use href="#i-arrow-out"/></svg></a>
                </div>
              </div>
            </li>
            <li class="game-card">
              <img src={base + "/assets/img/gridlock.png"} alt="" loading="lazy" decoding="async" width="1200" height="675" />
              <div class="game-body">
                <p class="flagship-badge">Interactive experiment &middot; WebGL2</p>
                <h4 class="game-title">Gridlock — a hand-written WebGL2 traffic simulation</h4>
                <p class="game-desc">A deterministic traffic simulation rendered by a small hand-written WebGL2 pipeline.</p>
                <div class="flagship-cta">
                  <a href="https://fadhlillah2.github.io/gridlock-webgl/" class="btn btn-solid btn-sm" target="_blank" rel="noopener" aria-label="Play the Gridlock demo (opens in new tab)">Play the demo</a>
                  <a href="https://github.com/fadhlillah2/gridlock-webgl" class="btn btn-ghost btn-sm" target="_blank" rel="noopener" aria-label="View the Gridlock source on GitHub (opens in new tab)">View source <svg class="ico" aria-hidden="true"><use href="#i-arrow-out"/></svg></a>
                </div>
              </div>
            </li>
            <li class="game-card">
              <img src={base + "/assets/img/breakout-3d.png"} alt="" loading="lazy" decoding="async" width="1200" height="675" />
              <div class="game-body">
                <p class="flagship-badge">Interactive experiment &middot; WebGL2</p>
                <h4 class="game-title">Breakout 3D — a hand-written WebGL2 brick breaker</h4>
                <p class="game-desc">A 3D brick breaker rendered by a small hand-written WebGL2 pipeline.</p>
                <div class="flagship-cta">
                  <a href="https://fadhlillah2.github.io/breakout-3d-webgl/" class="btn btn-solid btn-sm" target="_blank" rel="noopener" aria-label="Play the Breakout 3D demo (opens in new tab)">Play the demo</a>
                  <a href="https://github.com/fadhlillah2/breakout-3d-webgl" class="btn btn-ghost btn-sm" target="_blank" rel="noopener" aria-label="View the Breakout 3D source on GitHub (opens in new tab)">View source <svg class="ico" aria-hidden="true"><use href="#i-arrow-out"/></svg></a>
                </div>
              </div>
            </li>
            <li class="game-card">
              <img src={base + "/assets/img/tower-stack.png"} alt="" loading="lazy" decoding="async" width="1200" height="675" />
              <div class="game-body">
                <p class="flagship-badge">Interactive experiment &middot; WebGL2</p>
                <h4 class="game-title">Tower Stack — a hand-written WebGL2 game</h4>
                <p class="game-desc">A block-stacking game rendered by a small hand-written WebGL2 pipeline.</p>
                <div class="flagship-cta">
                  <a href="https://fadhlillah2.github.io/tower-stack-webgl/" class="btn btn-solid btn-sm" target="_blank" rel="noopener" aria-label="Play the Tower Stack demo (opens in new tab)">Play the demo</a>
                  <a href="https://github.com/fadhlillah2/tower-stack-webgl" class="btn btn-ghost btn-sm" target="_blank" rel="noopener" aria-label="View the Tower Stack source on GitHub (opens in new tab)">View source <svg class="ico" aria-hidden="true"><use href="#i-arrow-out"/></svg></a>
                </div>
              </div>
            </li>
          </ul>
        </div>

        <!-- Early-practice archive: native <details>, collapsed by default so the
             2021 JS practice apps don't visually compete with the flagship work above -->
        <details class="early-practice" data-reveal>
          <summary><span class="ep-prompt" aria-hidden="true">$</span> ls early-practice/ <span class="ep-note">— 9 vanilla-JS mini-apps (2021) &middot; all live demos</span><span class="ep-chevron" aria-hidden="true"></span></summary>
          <ul class="ep-grid">
            <li class="ep-item">
              <a href="https://fadhlillah2.github.io/calculator-app/" target="_blank" rel="noopener">
                <img src={base + "/assets/img/calculator.jpg"} alt="Calculator app screenshot" loading="lazy" decoding="async" width="800" height="600">
                <span class="ep-name">Calculator <svg class="ico" aria-hidden="true"><use href="#i-arrow-out"/></svg></span>
              </a>
            </li>
            <li class="ep-item">
              <a href="https://fadhlillah2.github.io/weather-app/" target="_blank" rel="noopener">
                <img src={base + "/assets/img/weather.jpg"} alt="Weather app screenshot" loading="lazy" decoding="async" width="800" height="600">
                <span class="ep-name">Weather <svg class="ico" aria-hidden="true"><use href="#i-arrow-out"/></svg></span>
              </a>
            </li>
            <li class="ep-item">
              <a href="https://fadhlillah2.github.io/ramadhanCountdownTimer-app/" target="_blank" rel="noopener">
                <img src={base + "/assets/img/countdown.jpg"} alt="Ramadan countdown timer screenshot" loading="lazy" decoding="async" width="800" height="544">
                <span class="ep-name">Ramadan countdown <svg class="ico" aria-hidden="true"><use href="#i-arrow-out"/></svg></span>
              </a>
            </li>
            <li class="ep-item">
              <a href="https://fadhlillah2.github.io/quiz-app/" target="_blank" rel="noopener">
                <img src={base + "/assets/img/quiz.jpg"} alt="Quiz app screenshot" loading="lazy" decoding="async" width="800" height="544">
                <span class="ep-name">Quiz <svg class="ico" aria-hidden="true"><use href="#i-arrow-out"/></svg></span>
              </a>
            </li>
            <li class="ep-item">
              <a href="https://fadhlillah2.github.io/ticTacToe-game/" target="_blank" rel="noopener">
                <img src={base + "/assets/img/tictac.jpg"} alt="Tic-tac-toe game screenshot" loading="lazy" decoding="async" width="800" height="600">
                <span class="ep-name">Tic-tac-toe <svg class="ico" aria-hidden="true"><use href="#i-arrow-out"/></svg></span>
              </a>
            </li>
            <li class="ep-item">
              <a href="https://fadhlillah2.github.io/drumKit-game/" target="_blank" rel="noopener">
                <img src={base + "/assets/img/drum1.jpg"} alt="Drum kit game screenshot" loading="lazy" decoding="async" width="800" height="600">
                <span class="ep-name">Drum kit <svg class="ico" aria-hidden="true"><use href="#i-arrow-out"/></svg></span>
              </a>
            </li>
            <li class="ep-item">
              <a href="https://fadhlillah2.github.io/toDoList-app/" target="_blank" rel="noopener">
                <img src={base + "/assets/img/toDoList.jpg"} alt="To-do list app screenshot" loading="lazy" decoding="async" width="800" height="600">
                <span class="ep-name">To-do list <svg class="ico" aria-hidden="true"><use href="#i-arrow-out"/></svg></span>
              </a>
            </li>
            <li class="ep-item">
              <a href="https://fadhlillah2.github.io/whackAMoncik-game/" target="_blank" rel="noopener">
                <img src={base + "/assets/img/moncik.jpg"} alt="Whack-a-mole game screenshot" loading="lazy" decoding="async" width="800" height="600">
                <span class="ep-name">Whack-a-mole <svg class="ico" aria-hidden="true"><use href="#i-arrow-out"/></svg></span>
              </a>
            </li>
            <li class="ep-item">
              <a href="https://fadhlillah2.github.io/piano-game/" target="_blank" rel="noopener">
                <img src={base + "/assets/img/piano1.jpg"} alt="Piano game screenshot" loading="lazy" decoding="async" width="800" height="600">
                <span class="ep-name">Piano <svg class="ico" aria-hidden="true"><use href="#i-arrow-out"/></svg></span>
              </a>
            </li>
          </ul>
        </details>

      </div>
    </section>
