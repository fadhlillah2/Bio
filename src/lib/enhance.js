import { mountSky } from './sky.js';

/**
 * Fadhlillah — portfolio behavior. No dependencies.
 * Everything here is an enhancement: without JS the page stays fully readable
 * (the .js class is never stamped, so no [data-reveal] element is ever hidden).
 *
 * Called from onMount; returns a cleanup function because SvelteKit keeps the
 * page alive across client-side navigation — observers, document listeners and
 * pending timers would otherwise leak between routes.
 */
export function enhance() {
  "use strict";

  // Only document-level listeners, observers and timers need cleanup —
  // element-scoped listeners die with the nodes Svelte removes on navigation.
  var timers = [];
  var later = function (fn, ms) { timers.push(setTimeout(fn, ms)); };

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Scroll reveal ---------- */
  var revealables = document.querySelectorAll('[data-reveal]');
  if (!window.IntersectionObserver || reduced) {
    Array.prototype.forEach.call(revealables, function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.06 });
    Array.prototype.forEach.call(revealables, function (el) { io.observe(el); });
  }

  /* ---------- Mobile nav ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  var setNav = function (open) {
    document.body.classList.toggle('nav-open', open);
    if (toggle) toggle.setAttribute('aria-expanded', String(open));
  };
  var mobileNav = window.matchMedia('(max-width: 920px)');
  var onNavBreakpoint = function (event) {
    if (!event.matches) setNav(false);
  };
  mobileNav.addEventListener('change', onNavBreakpoint);
  if (toggle) {
    toggle.addEventListener('click', function () {
      setNav(!document.body.classList.contains('nav-open'));
    });
  }
  if (nav) {
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
  }
  var onKeydown = function (e) {
    if (!document.body.classList.contains('nav-open')) return;

    if (e.key === 'Escape') {
      setNav(false);
      if (toggle) toggle.focus();
      return;
    }

    // Cycle in menu order: the toggle follows the links in the document.
    if (e.key === 'Tab' && nav) {
      var stops = [toggle].concat(Array.prototype.slice.call(nav.querySelectorAll('a, button:not(:disabled)')));
      var index = stops.indexOf(document.activeElement);
      if (index !== -1) {
        e.preventDefault();
        stops[(index + (e.shiftKey ? -1 : 1) + stops.length) % stops.length].focus();
      }
    }
  };
  document.addEventListener('keydown', onKeydown);

  /* ---------- Look switch ----------
   * The look itself is chosen by the inline boot script in app.html (the only place
   * the hour map lives); this only wires the buttons and remembers the choice.
   */
  var lookBtns = Array.prototype.slice.call(document.querySelectorAll('.look-btn'));
  var lookTimer = null;
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var setLook = function (look) {
    document.documentElement.setAttribute('data-look', look);
    lookBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-look') === look));
    });
    // the browser chrome should match the page it frames
    if (themeMeta) {
      themeMeta.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--ink-0').trim());
    }
  };
  setLook(document.documentElement.getAttribute('data-look') || 'night');

  lookBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var look = btn.getAttribute('data-look');
      try { localStorage.setItem('look', look); } catch (e) {}
      setLook(look);
      if (reduced) return;
      // the colour crossfade is scoped to this class so it never drags an ordinary hover
      document.documentElement.classList.add('is-switching');
      clearTimeout(lookTimer);
      lookTimer = setTimeout(function () { document.documentElement.classList.remove('is-switching'); }, 500);
      timers.push(lookTimer);
    });
  });

  /* ---------- Scroll state: sticky bar, back-to-top, section spy ---------- */
  var topbar = document.getElementById('topbar');
  var fabs = Array.prototype.slice.call(document.querySelectorAll('.fab, .look-switch'));
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var queued = false;

  var onScroll = function () {
    var y = window.scrollY;
    if (topbar) topbar.classList.toggle('is-stuck', y > 8);
    fabs.forEach(function (f) { f.classList.toggle('is-on', y > 420); });

    // last section whose top has passed just below the sticky bar wins
    var active = -1;
    targets.forEach(function (section, i) {
      if (section && section.getBoundingClientRect().top <= 140) active = i;
    });
    // on tall viewports the page bottoms out before the last section reaches that line
    if (links.length && window.innerHeight + y >= document.documentElement.scrollHeight - 2) active = links.length - 1;
    links.forEach(function (a, i) {
      if (i === active) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
    queued = false;
  };

  var onScrollQueue = function () {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(onScroll);
  };
  document.addEventListener('scroll', onScrollQueue, { passive: true });
  onScroll();

  /* ---------- Contact shortcut hides once you're already in Contact ---------- */
  var contactSection = document.getElementById('contact');
  var fabContact = document.querySelector('.fab-contact');
  var fabIo = null;
  if (contactSection && fabContact && window.IntersectionObserver) {
    fabIo = new IntersectionObserver(function (entries) {
      fabContact.classList.toggle('is-off', entries[entries.length - 1].isIntersecting);
    }, { threshold: 0.12 });
    fabIo.observe(contactSection);
  }

  /* ---------- Hero terminal: type the command, then stagger the response ---------- */
  var term = document.getElementById('hero-term');
  var cmd = document.getElementById('hero-cmd');
  if (term && cmd && !reduced) {
    var text = cmd.textContent;
    var lines = term.querySelectorAll('.tl:not(.tl-cmd)');
    term.classList.add('is-boot');
    cmd.textContent = '';
    var i = 0;
    var tick = function () {
      cmd.textContent = text.slice(0, ++i);
      if (i < text.length) return later(tick, 26);
      Array.prototype.forEach.call(lines, function (line, idx) {
        later(function () { line.classList.add('tl-on'); }, 220 + idx * 70);
      });
    };
    later(tick, 500);
  }

  /* ---------- 3D tilt: the hero terminal and the cards lean towards the pointer ----------
   * Fine pointers only — on touch there is no hover to lean into. JS writes custom
   * properties, never a transform string, so CSS keeps ownership of the resting pose.
   */
  var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var tiltFrame = 0;

  // one pending frame for the whole page: only one element is under the pointer at a time
  var addTilt = function (host, box, ryRest, rxRest, ampY, ampX) {
    var last = null;
    host.addEventListener('pointermove', function (e) {
      last = e;
      if (tiltFrame) return;
      tiltFrame = window.requestAnimationFrame(function () {
        tiltFrame = 0;
        if (!last) return; // the pointer left before this frame ran
        var hr = host.getBoundingClientRect();
        var br = box.getBoundingClientRect();
        var dx = (last.clientX - hr.left) / hr.width * 2 - 1;
        var dy = (last.clientY - hr.top) / hr.height * 2 - 1;
        box.style.setProperty('--ry', (ryRest + dx * ampY) + 'deg');
        box.style.setProperty('--rx', (rxRest - dy * ampX) + 'deg');
        box.style.setProperty('--mx', ((last.clientX - br.left) / br.width * 100) + '%');
        box.style.setProperty('--my', ((last.clientY - br.top) / br.height * 100) + '%');
      });
    });
    host.addEventListener('pointerleave', function () {
      last = null;
      box.style.removeProperty('--ry');
      box.style.removeProperty('--rx');
      box.style.removeProperty('--mx');
      box.style.removeProperty('--my');
    });
  };

  var hero = document.querySelector('.hero');
  // the WebGL sky mounts behind the hero; without WebGL2 the CSS orb/haze stay
  var unmountSky = hero ? mountSky(hero) : null;
  if (fine && !reduced) {
    // the terminal follows the whole hero, so it reacts before the pointer reaches it
    if (hero && term) addTilt(hero, term, -7, 2, 6, 5);
    Array.prototype.forEach.call(document.querySelectorAll('.service-card'), function (card) {
      addTilt(card, card, 0, 0, 4, 4);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.flagship'), function (card) {
      addTilt(card, card, 0, 0, 2.5, 2.5);
    });
  }

  /* ---------- Contact form ----------
   * AJAX submit with graceful failure (FormSubmit can be down — a plain POST
   * would strand the visitor on a raw Cloudflare error page). No-JS browsers
   * fall back to the form's plain action + ?sent=1 redirect. Messages are
   * injected into always-rendered live regions (revealing from display:none
   * makes role=status/alert announcements unreliable) and the fetch aborts
   * after 15s so the Send button never stays stuck disabled.
   */
  var sent = document.getElementById('contact-sent');
  var err = document.getElementById('contact-error');
  var SENT_MSG = 'Your message has been sent. Thank you!';
  var ERR_MSG = 'Sending failed — the form service is unreachable right now. Please email <a href="mailto:fadhlillah949699@gmail.com">fadhlillah949699@gmail.com</a> or use the WhatsApp link instead.';

  if (new URLSearchParams(window.location.search).get('sent') === '1' && sent) {
    sent.textContent = SENT_MSG;
  }

  var form = document.querySelector('.contact-form');
  var lookSwitch = document.querySelector('.look-switch');
  // only matters above 920px: below that the pill is hidden on this page (its buttons live in the menu drawer)
  if (form && lookSwitch) {
    form.addEventListener('focusin', function () { lookSwitch.classList.add('is-off'); });
    form.addEventListener('focusout', function () { lookSwitch.classList.remove('is-off'); });
  }
  if (form && window.fetch) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      var btnLabel = btn.textContent;
      sent.textContent = '';
      err.textContent = '';
      // the request can sit for up to 15s — a disabled button alone reads as a hang
      btn.disabled = true;
      btn.setAttribute('aria-busy', 'true');
      btn.textContent = 'Sending…';
      var ctrl = window.AbortController ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 15000) : null;
      fetch('https://formsubmit.co/ajax/fadhlillah949699@gmail.com', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form),
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      }).then(function (d) {
        // FormSubmit rejects with HTTP 200 and the string "false", which is truthy
        if (String(d.success) !== 'true') throw new Error(d.message);
        sent.textContent = SENT_MSG;
        form.reset();
      }).catch(function () {
        err.innerHTML = ERR_MSG;
      }).finally(function () {
        if (timer) clearTimeout(timer);
        btn.disabled = false;
        btn.removeAttribute('aria-busy');
        btn.textContent = btnLabel;
      });
    });
  }

  return function cleanup() {
    setNav(false);
    mobileNav.removeEventListener('change', onNavBreakpoint);
    if (io) io.disconnect();
    if (fabIo) fabIo.disconnect();
    if (tiltFrame) window.cancelAnimationFrame(tiltFrame);
    document.removeEventListener('scroll', onScrollQueue);
    document.removeEventListener('keydown', onKeydown);
    if (unmountSky) unmountSky();
    timers.forEach(function (t) { clearTimeout(t); });
    timers.length = 0;
    // <html> outlives the route, so a pending crossfade would otherwise stay switched on
    document.documentElement.classList.remove('is-switching');
  };
}
