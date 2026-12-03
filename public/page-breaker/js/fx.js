window.PB = window.PB || {};

(function (PB) {
  'use strict';

  const U = PB.U;
  const particles = [];
  const texts = [];

  function burst(x, y, color, count, opts) {
    const o = opts || {};
    const n = count || 12;
    for (let i = 0; i < n; i++) {
      const a = U.rand(0, U.TAU);
      const sp = U.rand(o.minSpeed || 40, o.maxSpeed || 260);
      particles.push({
        x: x,
        y: y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - (o.lift || 0),
        g: o.gravity === undefined ? 620 : o.gravity,
        life: U.rand(0.3, o.life || 0.8),
        max: 1,
        size: U.rand(o.minSize || 1.5, o.maxSize || 4.5),
        color: color,
        shape: o.shape || 'square',
        drag: o.drag || 0.99
      });
      particles[particles.length - 1].max = particles[particles.length - 1].life;
    }
  }

  function text(x, y, str, color, size) {
    texts.push({
      x: x,
      y: y,
      text: str,
      color: color || '#eaf2ff',
      size: size || 16,
      life: 0.9,
      max: 0.9,
      vy: -46
    });
  }

  function update(dt) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      p.vy += p.g * dt;
      p.vx *= p.drag;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
    for (let i = texts.length - 1; i >= 0; i--) {
      const t = texts[i];
      t.life -= dt;
      if (t.life <= 0) {
        texts.splice(i, 1);
        continue;
      }
      t.y += t.vy * dt;
      t.vy *= 0.96;
    }
  }

  function drawParticles(ctx) {
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const a = Math.max(0, p.life / p.max);
      ctx.globalAlpha = a;
      ctx.fillStyle = p.color;
      if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, U.TAU);
        ctx.fill();
      } else {
        ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      }
    }
    ctx.globalAlpha = 1;
  }

  function drawTexts(ctx) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < texts.length; i++) {
      const t = texts[i];
      const a = Math.max(0, Math.min(1, t.life / t.max * 1.4));
      ctx.globalAlpha = a;
      ctx.font = '800 ' + t.size + 'px "JetBrains Mono", Consolas, monospace';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(3,6,12,0.8)';
      ctx.strokeText(t.text, t.x, t.y);
      ctx.fillStyle = t.color;
      ctx.fillText(t.text, t.x, t.y);
    }
    ctx.globalAlpha = 1;
  }

  function clear() {
    particles.length = 0;
    texts.length = 0;
  }

  PB.FX = {
    burst: burst,
    text: text,
    update: update,
    drawParticles: drawParticles,
    drawTexts: drawTexts,
    clear: clear,
    count: function () { return particles.length + texts.length; }
  };
})(window.PB);
