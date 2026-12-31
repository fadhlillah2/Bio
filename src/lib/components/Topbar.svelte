<script>
  import { base } from "$app/paths";
  import LookButtons from "./LookButtons.svelte";
</script>

<!-- ======= Top bar ======= -->
<header class="topbar" id="topbar">
  <div class="topbar-inner">
    <a class="brand" href="#top">
      <span class="brand-mark" aria-hidden="true">F</span>
      <span class="brand-text">
        <span class="brand-name">Fadhlillah</span>
        <span class="brand-role">Backend &middot; AI Integration</span>
      </span>
    </a>

    <nav class="site-nav" id="site-nav" aria-label="Section navigation">
      <ul>
        <li><a href="#about" class="nav-link">About</a></li>
        <li><a href="#portfolio" class="nav-link">Work</a></li>
        <li><a href="#resume" class="nav-link">Experience</a></li>
        <li><a href="#skills" class="nav-link">Stack</a></li>
        <li><a href="#services" class="nav-link">Services</a></li>
        <li><a href="#contact" class="nav-link">Contact</a></li>
      </ul>
      <div class="nav-look" role="group" aria-label="Time of day">
        <span class="nav-look-label" aria-hidden="true">Time of day</span>
        <LookButtons />
      </div>
    </nav>

    <div class="topbar-actions">
      <a href="{base}/cv/Fadhlillah-CV-1-Page-EN.pdf" class="btn btn-solid btn-sm" download="Fadhlillah - Backend Software Engineer - CV (1 page).pdf">Download CV</a>
      <button class="nav-toggle" type="button" aria-label="Toggle navigation menu" aria-controls="site-nav" aria-expanded="false">
        <span class="nav-toggle-bars" aria-hidden="true"></span>
      </button>
    </div>
  </div>
</header>
