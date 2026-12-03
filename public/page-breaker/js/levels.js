window.PB = window.PB || {};

(function (PB) {
  'use strict';

  const U = PB.U;

  function brick(o) {
    return {
      x: o.x,
      y: o.y,
      w: o.w,
      h: o.h,
      hp: o.hp || 1,
      maxHp: o.hp || 1,
      type: o.type || 'banner',
      target: o.target || 'site-hero',
      label: o.label || '',
      sub: o.sub || '',
      row: o.row || 0,
      order: o.order || 0,
      drift: o.drift || 0,
      phase: U.rand(0, U.TAU),
      baseX: o.x,
      hitFlash: 0
    };
  }

  function row(y, items, opts) {
    const o = opts || {};
    const h = o.h || 26;
    const w = o.w || 90;
    const gap = o.gap || 8;
    const total = items.length * w + (items.length - 1) * gap;
    const x0 = o.x0 !== undefined ? o.x0 : (PB.CFG.W - total) / 2;
    return items.map(function (it, i) {
      return brick({
        x: x0 + i * (w + gap),
        y: y,
        w: w,
        h: h,
        label: it.label,
        target: it.target,
        type: it.type,
        hp: it.hp,
        row: o.row || 0
      });
    });
  }

  function cookieSlabs() {
    const out = [];
    for (let i = 0; i < 4; i++) {
      out.push(brick({
        x: 30 + i * 235,
        y: 92,
        w: 220,
        h: 48,
        hp: 2,
        type: 'cookie',
        target: 'site-cookie',
        label: 'BANNIÈRE COOKIES',
        sub: '2 HITS',
        row: 1
      }));
    }
    return out;
  }

  function zone1() {
    const out = cookieSlabs();
    out.push.apply(out, row(162, [
      { label: 'MENU', target: 'site-nav' },
      { label: 'HÉRO', target: 'site-hero' },
      { label: 'HÉRO', target: 'site-hero' },
      { label: 'ACTUS', target: 'site-card1' },
      { label: 'ACTUS', target: 'site-card1' },
      { label: 'BOUTIQUE', target: 'site-card2' },
      { label: 'BOUTIQUE', target: 'site-card2' },
      { label: 'PUB', target: 'site-ad' },
      { label: 'PUB', target: 'site-ad' }
    ], { row: 2 }));
    out.push.apply(out, row(200, [
      { label: 'BLOG', target: 'site-card3' },
      { label: 'BLOG', target: 'site-card3' },
      { label: 'ÉQUIPE', target: 'site-side' },
      { label: 'ÉQUIPE', target: 'site-side' },
      { label: 'FAQ', target: 'site-footer' },
      { label: 'FAQ', target: 'site-footer' },
      { label: 'LOGIN', target: 'site-search' },
      { label: 'LOGIN', target: 'site-search' },
      { label: '404', target: 'site-top' }
    ], { row: 3 }));
    out.push.apply(out, row(238, [
      { label: 'COOKIES', target: 'site-cookie', hp: 2, type: 'cookie', sub: '2 HITS' },
      { label: 'RGPD', target: 'site-cookie', hp: 2, type: 'cookie', sub: '2 HITS' },
      { label: 'MENU', target: 'site-nav' },
      { label: 'HÉRO', target: 'site-hero' },
      { label: 'ACTUS', target: 'site-card1' },
      { label: 'BOUTIQUE', target: 'site-card2' },
      { label: 'NEWSLETTER', target: 'site-news' }
    ], { row: 4 }));
    return out;
  }

  function zone2() {
    const out = [];
    out.push.apply(out, row(120, [
      { label: 'PUB', target: 'site-ad' },
      { label: 'ACTUS', target: 'site-card1' },
      { label: 'ACTUS', target: 'site-card1' },
      { label: 'PUB', target: 'site-ad' },
      { label: 'BLOG', target: 'site-card3' },
      { label: 'BLOG', target: 'site-card3' },
      { label: 'PUB', target: 'site-ad' },
      { label: 'SHOP', target: 'site-card2' },
      { label: 'SHOP', target: 'site-card2' }
    ], { row: 1 }));
    out.push.apply(out, row(158, [
      { label: 'NEWS', target: 'site-news' },
      { label: 'PUB', target: 'site-ad' },
      { label: 'PROMO', target: 'site-side' },
      { label: 'PROMO', target: 'site-side' },
      { label: 'PUB', target: 'site-ad' },
      { label: 'MENU', target: 'site-nav' },
      { label: 'MENU', target: 'site-nav' },
      { label: 'PUB', target: 'site-ad' },
      { label: 'NEWS', target: 'site-news' }
    ], { row: 2 }));
    out.push.apply(out, row(196, [
      { label: 'HÉRO', target: 'site-hero' },
      { label: 'HÉRO', target: 'site-hero' },
      { label: 'ACTUS', target: 'site-card1' },
      { label: 'BLOG', target: 'site-card3' },
      { label: 'SHOP', target: 'site-card2' },
      { label: 'SHOP', target: 'site-card2' },
      { label: 'FAQ', target: 'site-footer' },
      { label: 'FAQ', target: 'site-footer' },
      { label: 'LOGIN', target: 'site-search' }
    ], { row: 3 }));

    for (let i = 0; i < 5; i++) {
      out.push(brick({
        x: 62 + i * 180,
        y: 262,
        w: 132,
        h: 32,
        type: 'ad',
        target: 'site-ad',
        label: 'PUB CIBLÉE',
        row: 4,
        drift: 42 + i * 6
      }));
    }
    return out;
  }

  function zone3() {
    const out = [];
    out.push(brick({
      x: 310,
      y: 96,
      w: 380,
      h: 92,
      hp: 3,
      type: 'newsletter',
      target: 'site-news',
      label: 'S\'ABONNER À LA NEWSLETTER',
      sub: '3 HITS · BLOQUE L\'ÉCRAN',
      row: 1
    }));

    const fruits = [
      { x: 80, order: 1 },
      { x: 420, order: 2 },
      { x: 760, order: 3 }
    ];
    fruits.forEach(function (f) {
      out.push(brick({
        x: f.x,
        y: 208,
        w: 160,
        h: 52,
        type: 'captcha',
        target: 'site-search',
        label: 'FEU ' + f.order,
        sub: 'CAPTCHA',
        order: f.order,
        row: 2
      }));
    });

    out.push.apply(out, row(292, [
      { label: 'PANIER', target: 'site-card2' },
      { label: 'PANIER', target: 'site-card2' },
      { label: 'SHOP', target: 'site-card2' },
      { label: 'RGPD', target: 'site-cookie' },
      { label: 'COOKIES', target: 'site-cookie' },
      { label: 'NEWS', target: 'site-news' },
      { label: 'NEWS', target: 'site-news' },
      { label: 'LOGIN', target: 'site-search' },
      { label: 'LOGIN', target: 'site-search' }
    ], { row: 3 }));
    out.push.apply(out, row(330, [
      { label: 'MENU', target: 'site-nav' },
      { label: 'HÉRO', target: 'site-hero' },
      { label: 'HÉRO', target: 'site-hero' },
      { label: 'ACTUS', target: 'site-card1' },
      { label: 'ACTUS', target: 'site-card1' },
      { label: 'BLOG', target: 'site-card3' },
      { label: 'BLOG', target: 'site-card3' },
      { label: 'ÉQUIPE', target: 'site-side' },
      { label: 'ÉQUIPE', target: 'site-side' }
    ], { row: 4 }));
    out.push.apply(out, row(368, [
      { label: 'FOOTER', target: 'site-footer' },
      { label: 'FOOTER', target: 'site-footer' },
      { label: 'FOOTER', target: 'site-footer' },
      { label: 'TOP', target: 'site-top' },
      { label: 'TOP', target: 'site-top' },
      { label: 'PUB', target: 'site-ad' },
      { label: 'PUB', target: 'site-ad' }
    ], { row: 5 }));
    return out;
  }

  PB.LEVELS = [
    {
      id: 'home',
      name: 'ACCUEIL',
      theme: 'home',
      path: '/accueil',
      tagline: 'COOKIES & GROS BOUTONS',
      speed: 1,
      popupEvery: 0,
      popupMax: 0,
      hint: 'Les cookies encaissent 2 coups. Cassez aussi le site derrière.',
      build: zone1
    },
    {
      id: 'article',
      name: 'ACTUS',
      theme: 'article',
      path: '/actus/2026-le-scandale',
      tagline: 'PUBLICITÉS PARTOUT',
      speed: 1.05,
      popupEvery: 8,
      popupMax: 2,
      hint: 'Les pubs ciblées bougent. Les pop-ups bloquent : cliquez leur petit X.',
      build: zone2
    },
    {
      id: 'shop',
      name: 'BOUTIQUE',
      theme: 'shop',
      path: '/boutique/panier',
      tagline: 'CAPTCHA & NEWSLETTER',
      speed: 1.1,
      popupEvery: 10,
      popupMax: 2,
      hint: 'Captcha : touchez FEU 1, puis 2, puis 3. La newsletter tient en 3 coups.',
      build: zone3
    },
    {
      id: 'boss',
      name: 'ERREUR 404',
      theme: 'error',
      path: '/une-page-qui-nexiste-pas',
      tagline: 'LE BUG ORIGINEL',
      speed: 1.08,
      boss: true,
      popupEvery: 6.5,
      popupMax: 3,
      hint: 'Le 0 est la faille. Les 4 sont verrouillés.'
    }
  ];

  PB.BOSS = {
    hp: 3,
    digits: ['4', '0', '4'],
    w: 150,
    h: 210,
    gap: 24,
    y: 132
  };
})(window.PB);
