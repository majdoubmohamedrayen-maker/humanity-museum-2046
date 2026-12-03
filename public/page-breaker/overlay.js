/* PAGE BREAKER — site overlay loader
 *
 * Add to the host site once:  <script src="/page-breaker/overlay.js" defer></script>
 * Optional attribute:         data-auto-open="true"    (opens once per browser session)
 *                             data-auto-open="always"  (opens on every page load)
 * Optional attribute:         data-base="/page-breaker/"  (if the script path is unusual)
 */
(function () {
  'use strict';

  if (window.PageBreakerOverlay) return;

  const script = document.currentScript;
  const BASE = (function () {
    if (script && script.dataset.base) return script.dataset.base;
    if (script && script.src) return new URL('.', script.src).pathname;
    return '/page-breaker/';
  })();
  const AUTO_MODE = script ? (script.dataset.autoOpen || '') : '';
  const Z = 2147483640;

  const host = document.createElement('div');
  host.setAttribute('data-page-breaker-host', '');
  host.style.cssText = 'all:initial;position:static;';
  const root = host.attachShadow({ mode: 'open' });

  root.innerHTML = `
    <style>
      :host { all: initial; }
      * { box-sizing: border-box; }
      .pb-launch {
        position: fixed;
        right: max(16px, env(safe-area-inset-right));
        bottom: max(16px, env(safe-area-inset-bottom));
        z-index: ${Z};
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 11px 16px;
        border: 1px solid rgba(142, 245, 200, 0.55);
        border-radius: 999px;
        background: #070d17;
        color: #eaf4ff;
        font: 700 12px/1 "Consolas", "JetBrains Mono", monospace;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        cursor: pointer;
        box-shadow: 0 10px 34px rgba(0, 0, 0, 0.5), 0 0 0 4px rgba(142, 245, 200, 0.07);
        transition: transform 160ms ease, border-color 160ms ease, box-shadow 160ms ease;
      }
      .pb-launch:hover { transform: translateY(-2px); border-color: #8ef5c8; box-shadow: 0 14px 40px rgba(0, 0, 0, 0.55), 0 0 22px rgba(142, 245, 200, 0.22); }
      .pb-launch:focus-visible { outline: 2px solid #8ef5c8; outline-offset: 3px; }
      .pb-launch i {
        width: 22px; height: 22px;
        display: grid; place-items: center;
        border-radius: 6px;
        background: #8ef5c8;
        color: #04120c;
        font-style: normal;
        font-size: 10px;
        box-shadow: 0 0 14px rgba(142, 245, 200, 0.45);
      }
      .pb-launch small { display: block; margin-top: 3px; font-size: 8px; font-weight: 600; color: #8aa0bd; letter-spacing: 0.16em; }

      .pb-overlay {
        position: fixed;
        inset: 0;
        z-index: ${Z};
        display: none;
        flex-direction: column;
        background: #03050b;
      }
      .pb-overlay.open { display: flex; }
      .pb-bar {
        flex: none;
        display: flex;
        align-items: center;
        gap: 12px;
        height: 44px;
        padding: 0 10px 0 16px;
        background: #070d17;
        border-bottom: 1px solid #16233a;
        color: #eaf4ff;
        font: 700 11px/1 "Consolas", "JetBrains Mono", monospace;
        letter-spacing: 0.1em;
        text-transform: uppercase;
      }
      .pb-bar b { color: #8ef5c8; }
      .pb-bar .pb-spacer { flex: 1; }
      .pb-bar .pb-hint { color: #7f91ab; font-weight: 500; letter-spacing: 0.06em; font-size: 9px; }
      .pb-close {
        appearance: none;
        border: 1px solid #2a3b58;
        border-radius: 6px;
        background: #0b1422;
        color: #ffd166;
        font: 800 10px/1 "Consolas", monospace;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        padding: 8px 12px;
        cursor: pointer;
      }
      .pb-close:hover { border-color: #ffd166; background: #131f33; }
      .pb-close:focus-visible { outline: 2px solid #8ef5c8; outline-offset: 2px; }
      .pb-frame { flex: 1; width: 100%; border: 0; display: block; background: #03050b; }
      @media (max-width: 560px) {
        .pb-bar { height: 40px; padding-left: 10px; gap: 8px; }
        .pb-bar .pb-hint { display: none; }
        .pb-launch { padding: 10px 13px; font-size: 11px; }
      }
    </style>
    <button class="pb-launch" type="button" aria-haspopup="dialog" aria-controls="pb-overlay">
      <i aria-hidden="true">&#9654;</i>
      <span>PAGE BREAKER<small>JOUER</small></span>
    </button>
    <div class="pb-overlay" id="pb-overlay" role="dialog" aria-modal="true" aria-label="PAGE BREAKER — jeu">
      <div class="pb-bar">
        <span><b>PAGE BREAKER</b> &middot; SURCOUCHE DE JEU</span>
        <span class="pb-spacer"></span>
        <span class="pb-hint">LE SITE RESTE DERRI&Egrave;RE</span>
        <button class="pb-close" type="button" data-pb-close>RETOUR AU SITE</button>
      </div>
      <iframe class="pb-frame" title="PAGE BREAKER — casse-briques de destruction de site" allow="fullscreen; autoplay" data-pb-frame></iframe>
    </div>
  `;

  const launch = root.querySelector('.pb-launch');
  const overlay = root.querySelector('.pb-overlay');
  const closeBtn = root.querySelector('[data-pb-close]');
  const frame = root.querySelector('[data-pb-frame]');
  let scrollLock = '';
  let open = false;
  let lastFocus = null;

  function startFrame() {
    frame.src = BASE + 'index.html?embed=1';
  }

  function openGame() {
    if (open) return;
    open = true;
    lastFocus = document.activeElement;
    scrollLock = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    launch.style.display = 'none';
    overlay.classList.add('open');
    startFrame();
    closeBtn.focus({ preventScroll: true });
    document.addEventListener('keydown', onKey, true);
  }

  function closeGame() {
    if (!open) return;
    open = false;
    overlay.classList.remove('open');
    frame.src = 'about:blank';
    frame.removeAttribute('src');
    document.documentElement.style.overflow = scrollLock;
    launch.style.display = '';
    document.removeEventListener('keydown', onKey, true);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    else launch.focus({ preventScroll: true });
  }

  function onKey(e) {
    if (e.key === 'Escape' && !e.defaultPrevented) {
      e.preventDefault();
      closeGame();
    }
  }

  launch.addEventListener('click', openGame);
  closeBtn.addEventListener('click', closeGame);
  root.addEventListener('click', function (e) {
    if (e.target === overlay) closeGame();
  });

  window.PageBreakerOverlay = {
    open: openGame,
    close: closeGame,
    isOpen: function () { return open; }
  };

  const params = new URLSearchParams(window.location.search);
  const deepLink = params.get('pagebreaker') === '1' || window.location.hash === '#pagebreaker';
  let autoOnce = AUTO_MODE === 'always';
  if (AUTO_MODE === 'true') {
    try {
      autoOnce = sessionStorage.getItem('pagebreaker.overlay.auto') !== '1';
      sessionStorage.setItem('pagebreaker.overlay.auto', '1');
    } catch (err) {
      autoOnce = true;
    }
  }

  (document.body || document.documentElement).appendChild(host);
  if (deepLink || autoOnce) setTimeout(openGame, 350);
})();
