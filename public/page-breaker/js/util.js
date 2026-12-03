window.PB = window.PB || {};

(function (PB) {
  'use strict';

  const TAU = Math.PI * 2;

  PB.CFG = {
    W: 1000,
    H: 660,
    WALL: 18,
    TOP: 54,
    PADDLE_Y: 588,
    PADDLE_W: 132,
    PADDLE_H: 18,
    BALL_R: 8,
    BASE_SPEED: 430,
    LIVES: 3,
    MAX_LIVES: 5,
    MAX_POPUPS: 2
  };

  PB.U = {
    TAU: TAU,
    clamp: function (v, lo, hi) {
      return v < lo ? lo : v > hi ? hi : v;
    },
    lerp: function (a, b, t) {
      return a + (b - a) * t;
    },
    rand: function (a, b) {
      return a + Math.random() * (b - a);
    },
    randInt: function (a, b) {
      return Math.floor(a + Math.random() * (b - a + 1));
    },
    choice: function (arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    },
    pad: function (n) {
      return String(Math.max(0, Math.floor(n))).padStart(6, '0');
    },
    formatTime: function (sec) {
      const s = Math.max(0, Math.floor(sec));
      const m = Math.floor(s / 60);
      return m + ':' + String(s % 60).padStart(2, '0');
    },
    rgba: function (hex, alpha) {
      const n = parseInt(hex.slice(1), 16);
      return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + alpha + ')';
    },
    roundRect: function (ctx, x, y, w, h, r) {
      const rr = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + rr, y);
      ctx.arcTo(x + w, y, x + w, y + h, rr);
      ctx.arcTo(x + w, y + h, x, y + h, rr);
      ctx.arcTo(x, y + h, x, y, rr);
      ctx.arcTo(x, y, x + w, y, rr);
      ctx.closePath();
    },
    store: {
      get: function (key, fallback) {
        try {
          const v = localStorage.getItem(key);
          return v === null ? fallback : v;
        } catch (e) {
          return fallback;
        }
      },
      set: function (key, value) {
        try {
          localStorage.setItem(key, String(value));
        } catch (e) { /* storage unavailable */ }
      }
    }
  };
})(window.PB);
