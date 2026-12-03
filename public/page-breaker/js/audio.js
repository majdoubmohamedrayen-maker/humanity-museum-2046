window.PB = window.PB || {};

(function (PB) {
  'use strict';

  let ctx = null;
  let master = null;
  let noiseBuf = null;
  let muted = PB.U.store.get('pagebreaker.muted', '0') === '1';
  let music = { on: false, timer: null, step: 0, next: 0 };

  const BASS = [65.41, 0, 65.41, 0, 87.31, 0, 77.78, 0, 65.41, 0, 98, 0, 87.31, 0, 77.78, 0];
  const LEAD = [0, 0, 523.25, 0, 0, 659.25, 0, 587.33, 0, 0, 523.25, 0, 392, 0, 440, 0];

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.55;
      master.connect(ctx.destination);

      const len = Math.floor(ctx.sampleRate * 1.2);
      noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function toneAt(freq, dur, type, vol, at, slideTo) {
    if (!ctx || !master) return;
    const t0 = Math.max(ctx.currentTime + 0.005, at || ctx.currentTime);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(Math.max(20, freq), t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol || 0.15), t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  function noiseAt(dur, vol, freq, type, at) {
    if (!ctx || !master || !noiseBuf) return;
    const t0 = Math.max(ctx.currentTime + 0.005, at || ctx.currentTime);
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const filter = ctx.createBiquadFilter();
    filter.type = type || 'lowpass';
    filter.frequency.setValueAtTime(freq || 900, t0);
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol || 0.15, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(master);
    src.start(t0);
    src.stop(t0 + dur + 0.02);
  }

  function schedule() {
    if (!ctx || !music.on) return;
    if (ctx.state === 'suspended') return;
    while (music.next < ctx.currentTime + 0.3) {
      const at = music.next;
      const i = music.step % 16;
      if (BASS[i]) toneAt(BASS[i], 0.22, 'triangle', 0.05, at);
      if (LEAD[i]) toneAt(LEAD[i], 0.13, 'square', 0.013, at);
      if (i % 4 === 0) {
        toneAt(96, 0.16, 'sine', 0.1, at, 40);
        noiseAt(0.05, 0.035, 600, 'lowpass', at);
      }
      if (i % 2 === 1) noiseAt(0.03, 0.015, 6200, 'highpass', at);
      music.step++;
      music.next += 0.235;
    }
  }

  const api = {
    unlock: function () { ensure(); },
    isMuted: function () { return muted; },
    toggleMute: function () {
      muted = !muted;
      PB.U.store.set('pagebreaker.muted', muted ? '1' : '0');
      if (master) master.gain.value = muted ? 0 : 0.55;
      return muted;
    },
    ui: function () {
      if (!ensure()) return;
      toneAt(520, 0.05, 'square', 0.05);
    },
    start: function () {
      if (!ensure()) return;
      toneAt(196, 0.16, 'triangle', 0.12);
      toneAt(293.66, 0.2, 'triangle', 0.09, ctx.currentTime + 0.12);
      toneAt(440, 0.26, 'triangle', 0.07, ctx.currentTime + 0.24);
    },
    launch: function () {
      if (!ensure()) return;
      toneAt(200, 0.18, 'sawtooth', 0.08, ctx.currentTime, 720);
      noiseAt(0.08, 0.05, 2000, 'highpass');
    },
    brickHit: function () {
      if (!ensure()) return;
      toneAt(360, 0.045, 'square', 0.05, ctx.currentTime, 280);
    },
    brickBreak: function () {
      if (!ensure()) return;
      noiseAt(0.09, 0.1, 1500, 'bandpass');
      toneAt(680, 0.1, 'triangle', 0.07, ctx.currentTime, 220);
    },
    cookie: function () {
      if (!ensure()) return;
      noiseAt(0.18, 0.13, 800, 'lowpass');
      toneAt(320, 0.2, 'triangle', 0.1, ctx.currentTime, 120);
      toneAt(160, 0.18, 'sine', 0.08, ctx.currentTime + 0.02, 70);
    },
    paddle: function () {
      if (!ensure()) return;
      toneAt(560, 0.07, 'triangle', 0.11, ctx.currentTime, 360);
      noiseAt(0.035, 0.05, 2600, 'highpass');
    },
    wall: function () {
      if (!ensure()) return;
      toneAt(150, 0.04, 'sine', 0.05, ctx.currentTime, 110);
    },
    popup: function () {
      if (!ensure()) return;
      toneAt(880, 0.09, 'square', 0.045);
      toneAt(660, 0.1, 'square', 0.04, ctx.currentTime + 0.08);
      noiseAt(0.06, 0.04, 3000, 'highpass');
    },
    popupClose: function () {
      if (!ensure()) return;
      toneAt(740, 0.05, 'square', 0.06, ctx.currentTime, 1200);
      noiseAt(0.06, 0.05, 5000, 'highpass');
    },
    captchaOk: function () {
      if (!ensure()) return;
      toneAt(523, 0.08, 'sine', 0.1);
      toneAt(659, 0.08, 'sine', 0.09, ctx.currentTime + 0.07);
      toneAt(880, 0.14, 'sine', 0.08, ctx.currentTime + 0.14);
    },
    captchaError: function () {
      if (!ensure()) return;
      toneAt(180, 0.22, 'sawtooth', 0.11, ctx.currentTime, 120);
      toneAt(120, 0.2, 'square', 0.08, ctx.currentTime + 0.03, 90);
    },
    powerup: function (type) {
      if (!ensure()) return;
      const base = type === 'dark' ? 300 : type === 'undo' ? 500 : 620;
      toneAt(base, 0.08, 'triangle', 0.1);
      toneAt(base * 1.33, 0.1, 'triangle', 0.09, ctx.currentTime + 0.07);
      toneAt(base * 1.75, 0.14, 'triangle', 0.08, ctx.currentTime + 0.14);
    },
    adblock: function () {
      if (!ensure()) return;
      noiseAt(0.4, 0.16, 2400, 'lowpass');
      toneAt(120, 0.4, 'sawtooth', 0.1, ctx.currentTime, 50);
      toneAt(880, 0.2, 'square', 0.04, ctx.currentTime, 220);
    },
    lifeLost: function () {
      if (!ensure()) return;
      toneAt(240, 0.5, 'sawtooth', 0.14, ctx.currentTime, 60);
      noiseAt(0.4, 0.1, 700, 'lowpass');
    },
    bossHit: function () {
      if (!ensure()) return;
      toneAt(90, 0.4, 'sine', 0.2, ctx.currentTime, 30);
      noiseAt(0.3, 0.16, 900, 'lowpass');
      toneAt(420, 0.22, 'square', 0.05, ctx.currentTime + 0.03, 160);
    },
    bossDown: function () {
      if (!ensure()) return;
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (n, i) {
        toneAt(n, 0.3, 'triangle', 0.1, now + i * 0.11);
      });
      noiseAt(0.9, 0.15, 1400, 'lowpass', now);
      toneAt(60, 1.1, 'sine', 0.22, now, 24);
    },
    clear: function () {
      if (!ensure()) return;
      [523.25, 659.25, 783.99, 1046.5].forEach(function (n, i) {
        toneAt(n, 0.16, 'triangle', 0.09, ctx.currentTime + i * 0.09);
      });
    },
    win: function () {
      if (!ensure()) return;
      [392, 523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (n, i) {
        toneAt(n, 0.24, 'triangle', 0.1, ctx.currentTime + i * 0.12);
      });
      noiseAt(0.8, 0.07, 5000, 'highpass');
    },
    lose: function () {
      if (!ensure()) return;
      toneAt(220, 1, 'sawtooth', 0.15, ctx.currentTime, 36);
      noiseAt(0.8, 0.11, 500, 'lowpass');
    },
    glitch: function () {
      if (!ensure()) return;
      noiseAt(0.08, 0.05, 3800, 'highpass');
      toneAt(1200, 0.06, 'square', 0.03, ctx.currentTime, 300);
    },
    startMusic: function () {
      if (!ensure() || music.on) return;
      music.on = true;
      music.step = 0;
      music.next = ctx.currentTime + 0.12;
      if (music.timer) clearInterval(music.timer);
      music.timer = setInterval(schedule, 120);
    },
    stopMusic: function () {
      music.on = false;
      if (music.timer) {
        clearInterval(music.timer);
        music.timer = null;
      }
    }
  };

  PB.Audio = api;
})(window.PB);
