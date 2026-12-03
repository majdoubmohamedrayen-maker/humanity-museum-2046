window.PB = window.PB || {};

(function (PB) {
  'use strict';

  const U = PB.U;

  const PAGES = {
    home: {
      kicker: 'ÉDITION SPÉCIALE · 2026',
      title: 'BIENVENUE SUR<br>NOTRE SITE INTERNET',
      lede: 'Des actus fraîches, des cookies encore plus frais, et 4 321 partenaires qui vous veulent du bien.',
      cta: 'DÉCOUVRIR LA SUITE',
      ad: 'PUB',
      adSub: 'GAGNEZ UN IPHONE EN BOIS',
      news: 'NEWSLETTER',
      newsSub: '12 e-mails par jour. Pour toujours.',
      cookie: '🍪 Ce site utilise 4 321 cookies. Certains ne sont pas comestibles.',
      cards: [
        ['Top 10 des boutons "OK"', 'ACTUS'],
        ['Notre équipe (photo de banque d\'images)', 'ÉQUIPE'],
        ['Le scoop de trop', 'BLOG']
      ],
      footer: '© 2026 NOVA-BLOG™ — Tous droits réservés, même ceux que vous n\'avez pas.'
    },
    article: {
      kicker: 'EXCLUSIF · 2 431 COMMENTAIRES',
      title: 'LE SCANDALE QUI<br>CASSE INTERNET',
      lede: 'Nos journalistes ont cliqué sur un lien douteux. Ce qui arrive ensuite va vous surprendre.',
      cta: 'LIRE L\'ENQUÊTE (3/47)',
      ad: 'PUB',
      adSub: 'PERDEZ 12 KG DE DONNÉES',
      news: 'ALERTE INFO',
      newsSub: 'Activez les notifications. Toutes. Tout le temps.',
      cookie: '🍪 En continuant, vous acceptez nos 97 partenaires et leur chien.',
      cards: [
        ['Le clic qui a tout changé', 'ENQUÊTE'],
        ['Pourquoi votre curseur vous ment', 'TÉMOIGNAGE'],
        ['Non, ce site n\'est pas mort', 'DÉMENTI']
      ],
      footer: '© 2026 NOVA-BLOG™ — Article sponsorisé par une marque très discrète.'
    },
    shop: {
      kicker: 'PANIER · 1 ARTICLE · 0 PAYS',
      title: 'VOTRE ACHAT EST<br>PRESQUE FINI',
      lede: 'Plus que 14 étapes et un captcha avant la livraison. Votre carte vous remercie.',
      cta: 'PAYER (PEUT-ÊTRE)',
      ad: 'PROMO',
      adSub: '-2 % sur la livraison dès 900 €',
      news: 'NEWSLETTER',
      newsSub: 'Abonnez-vous pour ne jamais recevoir de nouvelles.',
      cookie: '🍪 Les cookies du panier ne sont pas remboursables.',
      cards: [
        ['Votre panier (vraiment)', 'PANIER'],
        ['Livraison estimée : un jour', 'SUIVI'],
        ['Conditions générales', 'LÉGAL']
      ],
      footer: '© 2026 NOVA-BLOG™ — Boutique certifiée par nous-mêmes.'
    },
    error: {
      kicker: 'ERREUR 404 · PAGE INTROUVABLE',
      title: 'CETTE PAGE<br>N\'EXISTE PAS',
      lede: 'Le serveur a cherché. Le serveur a cherché encore. Le serveur a abandonné.',
      cta: 'RETOUR (IMPOSSIBLE)',
      ad: 'ERREUR',
      adSub: '0 résultat · 0 espoir',
      news: '404',
      newsSub: 'Le formulaire d\'abonnement est introuvable.',
      cookie: '🍪 Même les cookies sont partis.',
      cards: [
        ['La page que vous cherchiez', 'NON TROUVÉE'],
        ['Le lien cliqué', 'SUSPECT'],
        ['Votre patience', 'EXPIRÉE']
      ],
      footer: '© 404 — Le site est cassé. C\'est un peu de votre faute.'
    }
  };

  const TARGETS = [
    'site-top', 'site-logo', 'site-nav', 'site-search', 'site-hero',
    'site-card1', 'site-card2', 'site-card3', 'site-side', 'site-ad',
    'site-news', 'site-footer', 'site-cookie'
  ];

  let stageEl = null;
  let siteEl = null;
  let layer = null;
  let debris = [];
  let raf = null;
  let lastTs = 0;

  function ensureLayer() {
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'debris-layer';
      stageEl.appendChild(layer);
    }
  }

  function copyFor(theme) {
    return PAGES[theme] || PAGES.home;
  }

  const api = {
    init: function (stage) {
      stageEl = stage;
      siteEl = stage.querySelector('#site');
      ensureLayer();
    },

    setZone: function (level) {
      if (!siteEl) return;
      const theme = level.theme || 'home';
      const page = copyFor(theme);
      siteEl.setAttribute('data-theme', theme);
      siteEl.classList.remove('dead', 'crashed');

      const stamp = document.getElementById('stamp');
      if (stamp) stamp.classList.remove('show');

      TARGETS.forEach(function (id) {
        api.restoreTarget(id);
      });
      if (layer) {
        Array.prototype.slice.call(layer.children).forEach(function (n) { n.remove(); });
      }
      debris.length = 0;

      const q = function (id) { return document.getElementById(id); };
      const setText = function (id, txt) {
        const el = q(id);
        if (el) el.textContent = txt;
      };
      const setHtml = function (id, html) {
        const el = q(id);
        if (el) el.innerHTML = html;
      };

      setText('site-hero-kicker', page.kicker);
      setHtml('site-hero-title', page.title);
      setText('site-hero-lede', page.lede);
      setText('site-hero-cta', page.cta);
      setText('site-ad-label', page.ad);
      setText('site-ad-sub', page.adSub);
      setText('site-news-title', page.news);
      setText('site-news-sub', page.newsSub);
      setText('site-cookie-text', page.cookie);
      setText('site-footer-text', page.footer);
      for (let i = 0; i < 3; i++) {
        setText('site-card' + (i + 1) + '-title', page.cards[i][0]);
        setText('site-card' + (i + 1) + '-tag', page.cards[i][1]);
      }

      siteEl.classList.remove('boot');
      void siteEl.offsetWidth;
      siteEl.classList.add('boot');
    },

    hit: function (target) {
      const el = document.getElementById(target);
      if (!el || el.dataset.gone) return;
      if (el.closest('[data-gone]')) return;
      el.classList.add('hit', 'cracked');
      window.clearTimeout(el.__hitTimer);
      el.__hitTimer = window.setTimeout(function () {
        el.classList.remove('hit');
      }, 180);
    },

    collapse: function (target) {
      const el = document.getElementById(target);
      if (!el || el.dataset.gone) return;
      if (el.closest('[data-gone]')) return;
      const r = el.getBoundingClientRect();
      const sr = stageEl.getBoundingClientRect();
      if (r.width < 4 || r.height < 4) return;
      if (r.top - sr.top > sr.height) return;

      el.dataset.gone = '1';
      el.style.visibility = 'hidden';
      el.classList.remove('hit');

      const clone = el.cloneNode(true);
      clone.removeAttribute('id');
      const kids = clone.querySelectorAll('[id]');
      for (let i = 0; i < kids.length; i++) kids[i].removeAttribute('id');
      clone.removeAttribute('data-gone');
      clone.querySelectorAll('[data-gone]').forEach(function (n) { n.removeAttribute('data-gone'); });
      clone.classList.add('debris');
      clone.style.cssText = [
        'position:absolute',
        'left:0', 'top:0',
        'width:' + r.width + 'px',
        'height:' + r.height + 'px',
        'margin:0',
        'z-index:1',
        'pointer-events:none',
        'transform-origin:50% 50%',
        'will-change:transform,opacity'
      ].join(';');

      ensureLayer();
      layer.appendChild(clone);

      const floor = stageEl.clientHeight - r.height - 2;
      debris.push({
        el: clone,
        x: r.left - sr.left,
        y: r.top - sr.top,
        w: r.width,
        h: r.height,
        vx: U.rand(-70, 70),
        vy: U.rand(-180, -50),
        rot: U.rand(-0.05, 0.05),
        vr: U.rand(-1.3, 1.3),
        floor: floor,
        age: 0,
        settled: false
      });

      while (debris.length > 16) {
        const old = debris.shift();
        old.el.remove();
      }
      startLoop();
    },

    restoreTarget: function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.style.visibility = '';
      el.removeAttribute('data-gone');
      el.classList.remove('hit', 'cracked');
    },

    shake: function () {
      if (!siteEl) return;
      siteEl.classList.remove('quake');
      void siteEl.offsetWidth;
      siteEl.classList.add('quake');
    },

    crash: function () {
      if (!siteEl) return;
      siteEl.classList.add('crashed');
      const stamp = document.getElementById('stamp');
      if (stamp) {
        stamp.textContent = 'SITE INJOIGNABLE';
        stamp.classList.add('show');
      }
    },

    finale: function () {
      if (!siteEl) return;
      siteEl.classList.add('dead');
      TARGETS.forEach(function (id, i) {
        window.setTimeout(function () {
          api.collapse(id);
        }, i * 95);
      });
      const stamp = document.getElementById('stamp');
      if (stamp) {
        window.setTimeout(function () {
          stamp.textContent = 'SITE INTROUVABLE';
          stamp.classList.add('show');
        }, 900);
      }
    },

    reset: function () {
      api.setZone({ theme: 'home' });
    }
  };

  function startLoop() {
    if (raf) return;
    lastTs = 0;
    raf = requestAnimationFrame(step);
  }

  function step(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.034, (ts - lastTs) / 1000);
    lastTs = ts;
    let alive = false;

    for (let i = debris.length - 1; i >= 0; i--) {
      const d = debris[i];
      d.age += dt;
      if (!d.settled) {
        d.vy += 1500 * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.rot += d.vr * dt;
        d.vx *= 0.995;

        if (d.y >= d.floor) {
          d.y = d.floor;
          if (Math.abs(d.vy) < 70) {
            d.settled = true;
            d.vy = 0;
            d.vx = 0;
            d.vr = 0;
          } else {
            d.vy *= -0.3;
            d.vx *= 0.62;
            d.vr *= 0.55;
          }
        }
      }
      let alpha = 1;
      if (d.age > 1.5) alpha = Math.max(0, 1 - (d.age - 1.5) / 0.9);
      d.el.style.transform = 'translate(' + d.x.toFixed(1) + 'px,' + d.y.toFixed(1) + 'px) rotate(' + d.rot.toFixed(3) + 'rad)';
      d.el.style.opacity = alpha.toFixed(2);

      if (d.age > 2.4 || alpha <= 0) {
        d.el.remove();
        debris.splice(i, 1);
      } else {
        alive = true;
      }
    }

    if (alive) {
      raf = requestAnimationFrame(step);
    } else {
      raf = null;
    }
  }

  PB.Site = api;
})(window.PB);
