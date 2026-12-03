window.PB = window.PB || {};

(function (PB) {
  'use strict';

  if (new URLSearchParams(window.location.search).get('embed') === '1') {
    document.body.classList.add('embed');
  }

  const U = PB.U;
  const C = PB.CFG;
  const BASE_TITLE = 'PAGE BREAKER — le site doit tomber';

  const canvas = document.getElementById('game');
  const stage = document.getElementById('stage');
  const consoleEl = document.getElementById('console');
  const ctx = canvas.getContext('2d');
  const site = document.getElementById('site');
  const urlPath = document.getElementById('url-path');
  const statusMain = document.getElementById('status-main');

  const el = {
    score: document.getElementById('hud-score'),
    combo: document.getElementById('hud-combo'),
    lives: document.getElementById('hud-lives'),
    zone: document.getElementById('hud-zone'),
    step: document.getElementById('hud-step'),
    effects: document.getElementById('hud-effects'),
    toast: document.getElementById('toast'),
    bestMenu: document.getElementById('best-menu'),
    sound: document.getElementById('btn-sound'),
    full: document.getElementById('btn-full'),
    favicon: document.getElementById('favicon'),
    clearKicker: document.getElementById('clear-kicker'),
    clearTitle: document.getElementById('clear-title'),
    clearScore: document.getElementById('clear-score'),
    clearBonus: document.getElementById('clear-bonus'),
    clearNext: document.getElementById('clear-next'),
    clearBar: document.getElementById('clear-bar'),
    clearNote: document.getElementById('clear-note'),
    nextBtn: document.getElementById('btn-next'),
    overScore: document.getElementById('over-score'),
    overBest: document.getElementById('over-best'),
    overTime: document.getElementById('over-time'),
    overMeta: document.getElementById('over-meta'),
    winScore: document.getElementById('win-score'),
    winBest: document.getElementById('win-best'),
    winTime: document.getElementById('win-time'),
    winMeta: document.getElementById('win-meta'),
    stamp: document.getElementById('stamp')
  };

  let best = parseInt(U.store.get('pagebreaker.best', '0'), 10) || 0;
  let lastFrame = 0;
  let toastTimer = null;
  let titleTimer = null;
  let prankTimer = null;
  let bestSaved = false;

  const hudCache = { score: -1, combo: -1, lives: -1, zone: '', step: '', effects: '' };

  const FAVI = {
    base: el.favicon.getAttribute('href'),
    warn: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 rx=%2722%27 fill=%27%23ffcf3f%27/%3E%3Ctext x=%2750%27 y=%2772%27 font-size=%2764%27 text-anchor=%27middle%27 font-family=%27Arial%27 font-weight=%27900%27 fill=%27%23101620%27%3E!%3C/text%3E%3C/svg%3E',
    error: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 rx=%2722%27 fill=%27%23ff5c7a%27/%3E%3Ctext x=%2750%27 y=%2766%27 font-size=%2734%27 text-anchor=%27middle%27 font-family=%27Arial%27 font-weight=%27900%27 fill=%27%23ffffff%27%3E404%3C/text%3E%3C/svg%3E'
  };

  const game = new PB.Game(canvas, {
    onZoneStart: function (level, index) {
      PB.Site.setZone(level);
      el.zone.textContent = level.name;
      el.step.textContent = String(index + 1).padStart(2, '0') + ' / 04';
      urlPath.textContent = level.path;
      consoleEl.classList.remove('boss-on', 'glitch');
      if (level.boss) consoleEl.classList.add('boss-on');
      setFavicon(level.boss ? 'error' : 'base');
      restoreTitle();
      PB.Audio.startMusic();
      showToast('PAGE ' + (index + 1) + ' · ' + level.name + ' — ' + level.hint, 'info');
      hudCache.zone = '';
    },
    onZoneClear: function (payload) {
      best = Math.max(best, game.score);
      el.clearKicker.textContent = payload.level.name + ' PURGÉE';
      el.clearTitle.textContent = payload.level.name;
      el.clearScore.textContent = U.pad(payload.score);
      el.clearBonus.textContent = '+' + payload.bonus;
      el.clearNext.textContent = payload.nextLevel ? payload.nextLevel.name : '404';
      el.clearBar.style.width = ((payload.index + 1) / 4 * 100) + '%';
      el.nextBtn.textContent = payload.bossNext ? 'AFFRONTER LE 404' : 'PAGE SUIVANTE';
      el.clearNote.textContent = payload.bossNext
        ? 'DERNIÈRE PAGE. LE BUG VOUS ATTEND.'
        : 'HORS DE CETTE PAGE, HORS DU SITE.';
      showOverlay('ov-clear');
      glitchConsole();
      PB.Audio.stopMusic();
    },
    onLifeLost: function () {
      glitchConsole();
      prankTitle('Not responding…', 2300, 'warn');
    },
    onGameOver: function (summary) {
      saveBest(summary.score);
      el.overScore.textContent = U.pad(summary.score);
      el.overBest.textContent = U.pad(best);
      el.overTime.textContent = U.formatTime(summary.time);
      el.overMeta.textContent = summary.bricks + ' briques · ' + summary.popups + ' pop-ups fermés · ' + summary.captchas + ' captcha';
      showOverlay('ov-over');
      PB.Site.crash();
      setFavicon('error');
      glitchConsole(900);
      restoreTitle('CRASH · SITE INJOIGNABLE');
    },
    onWin: function (summary) {
      saveBest(summary.score);
      el.winScore.textContent = U.pad(summary.score);
      el.winBest.textContent = U.pad(best);
      el.winTime.textContent = U.formatTime(summary.time);
      el.winMeta.textContent = summary.bricks + ' briques · ' + summary.popups + ' pop-ups · ' +
        summary.captchas + ' captcha · site entièrement démonté';
      showOverlay('ov-win');
      setFavicon('error');
      restoreTitle('SITE INTROUVABLE · PAGE BREAKER');
      celebrate();
    },
    onBossStart: function () {
      setFavicon('error');
      restoreTitle('404 — page introuvable');
      showToast('BOSS FINAL · 404 — SEUL LE 0 EST VULNÉRABLE', 'bad');
      glitchConsole(700);
    },
    onBossHit: function (hp) {
      glitchConsole();
      if (hp > 0) {
        showToast('404 · INTÉGRITÉ DU BUG : ' + hp + '/3', 'bad');
        prankTitle('Not responding…', 1600, 'warn');
      }
    },
    onBossDown: function () {
      PB.Site.finale();
      showToast('404 DÉTRUIT · LE SITE S\'EFFONDRE', 'good');
      glitchConsole(1400);
      setFavicon('error');
      restoreTitle('404 — le site tombe');
    },
    onDark: function (on) {
      document.body.classList.toggle('darkmode', !!on);
    },
    onPowerup: function () {
      glitchConsole(260);
    },
    onToast: showToast,
    onTargetHit: function (target) {
      PB.Site.hit(target);
    },
    onTargetGone: function (target) {
      PB.Site.collapse(target);
    }
  });

  PB.Site.init(stage);
  PB.game = game;
  window.game = game;

  function setFavicon(kind) {
    el.favicon.setAttribute('href', FAVI[kind] || FAVI.base);
  }

  function setTitle(t) {
    document.title = t;
    window.clearTimeout(titleTimer);
    titleTimer = null;
  }

  function restoreTitle(t) {
    window.clearTimeout(titleTimer);
    titleTimer = null;
    if (t) {
      document.title = t;
      return;
    }
    if (game.state === 'playing' && game.boss) {
      document.title = '404 — page introuvable';
    } else {
      document.title = BASE_TITLE;
    }
  }

  function prankTitle(text, ms, icon) {
    document.title = text;
    setFavicon(icon || 'warn');
    window.clearTimeout(titleTimer);
    titleTimer = window.setTimeout(function () {
      restoreTitle();
      if (game.state === 'playing' && game.boss) setFavicon('error');
      else setFavicon('base');
    }, ms || 2400);
  }

  function startPranks() {
    window.clearInterval(prankTimer);
    prankTimer = window.setInterval(function () {
      if (game.state !== 'playing') return;
      if (Math.random() > 0.72) return;
      const pranks = [
        'Not responding…',
        '(1) Nouveau message',
        'Ce site utilise des cookies',
        'Pourquoi ce curseur tremble ?',
        'Page 1 sur 47'
      ];
      prankTitle(U.choice(pranks), 2500, 'warn');
    }, 17000);
  }

  function showToast(text, kind) {
    el.toast.textContent = text;
    el.toast.className = 'toast show ' + (kind || 'info');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      el.toast.className = 'toast';
    }, 2600);
  }

  function glitchConsole(ms) {
    consoleEl.classList.remove('glitch');
    void consoleEl.offsetWidth;
    consoleEl.classList.add('glitch');
    window.setTimeout(function () {
      consoleEl.classList.remove('glitch');
    }, ms || 480);
  }

  function showOverlay(id) {
    hideOverlays();
    const ov = document.getElementById(id);
    if (ov) ov.hidden = false;
    consoleEl.classList.toggle('menu-on', id === 'ov-menu');
  }

  function hideOverlays() {
    ['ov-menu', 'ov-pause', 'ov-clear', 'ov-over', 'ov-win'].forEach(function (id) {
      const ov = document.getElementById(id);
      if (ov) ov.hidden = true;
    });
    consoleEl.classList.remove('menu-on');
  }

  function saveBest(score) {
    if (score > best) {
      best = score;
      U.store.set('pagebreaker.best', best);
      bestSaved = true;
    }
    el.bestMenu.textContent = U.pad(best);
    el.bestMenu.parentElement.classList.toggle('new', bestSaved);
  }

  function setupCanvas() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    game.dpr = dpr;
    canvas.width = Math.round(C.W * dpr);
    canvas.height = Math.round(C.H * dpr);
  }

  function pointerPos(evt) {
    const r = canvas.getBoundingClientRect();
    return {
      x: (evt.clientX - r.left) / r.width * C.W,
      y: (evt.clientY - r.top) / r.height * C.H
    };
  }

  function buildLives() {
    el.lives.innerHTML = '';
    for (let i = 0; i < C.MAX_LIVES; i++) {
      const t = document.createElement('i');
      t.className = 'tab' + (i < C.LIVES ? ' on' : '');
      t.innerHTML = '<b></b>';
      el.lives.appendChild(t);
    }
  }

  function syncHud() {
    const score = U.pad(game.score);
    if (score !== hudCache.score) {
      el.score.textContent = score;
      hudCache.score = score;
    }
    const combo = '×' + game.multiplier();
    if (combo !== hudCache.combo) {
      el.combo.textContent = combo;
      hudCache.combo = combo;
    }
    if (game.lives !== hudCache.lives) {
      const tabs = el.lives.children;
      for (let i = 0; i < tabs.length; i++) {
        tabs[i].className = 'tab' + (i < game.lives ? ' on' : '');
      }
      hudCache.lives = game.lives;
    }
    if (game.level && game.level.name !== hudCache.zone) {
      el.zone.textContent = game.level.name;
      hudCache.zone = game.level.name;
    }

    let fx = '';
    if (game.slowTimer > 0) fx += '<em class="fx dark">DARK ' + Math.ceil(game.slowTimer) + 's</em>';
    if (game.boss && !game.boss.dead) fx += '<em class="fx boss">404 ' + game.boss.hp + '/' + game.boss.maxHp + '</em>';
    if (!fx) fx = '<em class="fx none">—</em>';
    if (fx !== hudCache.effects) {
      el.effects.innerHTML = fx;
      hudCache.effects = fx;
    }
  }

  function startGame() {
    bestSaved = false;
    hideOverlays();
    consoleEl.classList.remove('glitch', 'boss-on');
    game.startRun();
    startPranks();
  }

  function goMenu() {
    hideOverlays();
    game.resetToMenu();
    PB.Site.setZone(PB.LEVELS[0]);
    urlPath.textContent = PB.LEVELS[0].path;
    el.zone.textContent = PB.LEVELS[0].name;
    el.step.textContent = '00 / 04';
    el.score.textContent = '000000';
    el.combo.textContent = '×1';
    el.effects.innerHTML = '<em class="fx none">—</em>';
    hudCache.score = '000000';
    hudCache.combo = '×1';
    hudCache.zone = PB.LEVELS[0].name;
    hudCache.effects = '<em class="fx none">—</em>';
    hudCache.lives = -1;
    document.body.classList.remove('darkmode');
    consoleEl.classList.remove('boss-on', 'glitch');
    setFavicon('base');
    setTitle(BASE_TITLE);
    window.clearInterval(prankTimer);
    showOverlay('ov-menu');
    el.bestMenu.textContent = U.pad(best);
  }

  function togglePause() {
    if (game.state === 'playing') {
      game.state = 'paused';
      game.keys.left = false;
      game.keys.right = false;
      PB.Audio.stopMusic();
      showOverlay('ov-pause');
    } else if (game.state === 'paused') {
      game.state = 'playing';
      hideOverlays();
      PB.Audio.startMusic();
    }
  }

  function toggleSound() {
    PB.Audio.unlock();
    const m = PB.Audio.toggleMute();
    el.sound.textContent = 'SON : ' + (m ? 'OFF' : 'ON');
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      const req = consoleEl.requestFullscreen || consoleEl.webkitRequestFullscreen;
      if (req) req.call(consoleEl);
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  }

  function celebrate() {
    let n = 0;
    const timer = window.setInterval(function () {
      PB.FX.burst(U.rand(120, C.W - 120), U.rand(120, 420), U.choice(['#8ef5c8', '#ffd166', '#ff5c7a', '#8db4ff']), 20, {
        maxSpeed: 320, life: 1.1
      });
      if (++n > 7) window.clearInterval(timer);
    }, 160);
  }

  document.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    PB.Audio.unlock();
    PB.Audio.ui();
    const action = btn.getAttribute('data-action');
    if (action === 'start' || action === 'restart') {
      startGame();
    } else if (action === 'next') {
      game.nextZone();
      hideOverlays();
      if (game.state === 'playing') startPranks();
    } else if (action === 'resume') {
      togglePause();
    } else if (action === 'menu') {
      goMenu();
    } else if (action === 'howto') {
      const extra = document.getElementById('howto-extra');
      extra.classList.toggle('hidden');
      btn.textContent = extra.classList.contains('hidden') ? 'CONTRÔLES' : 'MASQUER';
    }
  });

  window.addEventListener('keydown', function (e) {
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'button' && (e.code === 'Space' || e.code === 'Enter')) return;

    if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
      game.keys.left = true;
      if (game.state === 'playing') e.preventDefault();
    } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
      game.keys.right = true;
      if (game.state === 'playing') e.preventDefault();
    } else if (e.code === 'Space') {
      if (game.state === 'playing') {
        e.preventDefault();
        PB.Audio.unlock();
        if (game.serving) game.launch();
      } else if (game.state === 'menu') {
        e.preventDefault();
        startGame();
      } else if (game.state === 'clear') {
        e.preventDefault();
        game.nextZone();
        hideOverlays();
      }
    } else if (e.code === 'Escape' || e.code === 'KeyP') {
      if (game.state === 'playing' || game.state === 'paused') {
        e.preventDefault();
        togglePause();
      }
    } else if (e.code === 'KeyM') {
      toggleSound();
    } else if (e.code === 'KeyF') {
      toggleFullscreen();
    } else if (e.code === 'Enter' && game.state === 'clear') {
      game.nextZone();
      hideOverlays();
    }
  });

  window.addEventListener('keyup', function (e) {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') game.keys.left = false;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') game.keys.right = false;
  });

  stage.addEventListener('pointermove', function (e) {
    if (game.state !== 'playing') return;
    const p = pointerPos(e);
    game.setPaddleTarget(p.x);
    game.setAimFromPoint(p.x, p.y);
  });

  stage.addEventListener('pointerdown', function (e) {
    if (game.state !== 'playing') return;
    PB.Audio.unlock();
    const p = pointerPos(e);
    game.setPaddleTarget(p.x);
    game.setAimFromPoint(p.x, p.y);
    if (game.serving) game.launch();
  });

  window.addEventListener('blur', function () {
    if (game.state === 'playing') togglePause();
  });

  el.sound.addEventListener('click', toggleSound);
  el.full.addEventListener('click', toggleFullscreen);
  window.addEventListener('resize', setupCanvas);

  document.addEventListener('visibilitychange', function () {
    if (document.hidden && game.state === 'playing') togglePause();
  });

  function frame(now) {
    const dt = Math.min(0.033, lastFrame ? (now - lastFrame) / 1000 : 0.016);
    lastFrame = now;
    if (game.state === 'playing') game.update(dt);
    PB.Renderer.draw(ctx, game);
    syncHud();
    requestAnimationFrame(frame);
  }

  setupCanvas();
  buildLives();
  PB.Site.setZone(PB.LEVELS[0]);
  el.bestMenu.textContent = U.pad(best);
  el.sound.textContent = 'SON : ' + (PB.Audio.isMuted() ? 'OFF' : 'ON');
  syncHud();
  showOverlay('ov-menu');
  requestAnimationFrame(frame);
})(window.PB);
