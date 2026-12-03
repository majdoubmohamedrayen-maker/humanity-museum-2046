window.PB = window.PB || {};

(function (PB) {
  'use strict';

  const C = PB.CFG;
  const U = PB.U;
  const TAU = U.TAU;

  const MONO = '"JetBrains Mono", Consolas, monospace';
  const ACCENTS = ['#8ef5c8', '#8db4ff', '#ff9ec4', '#ffd166', '#c9a7ff'];

  function fitText(ctx, text, maxW, size, weight, family) {
    let s = size;
    ctx.font = (weight || 700) + ' ' + s + 'px ' + (family || MONO);
    while (ctx.measureText(text).width > maxW && s > 6) {
      s -= 0.5;
      ctx.font = (weight || 700) + ' ' + s + 'px ' + (family || MONO);
    }
    return s;
  }

  function drawBackground(ctx, game) {
    ctx.fillStyle = 'rgba(4,7,15,0.65)';
    ctx.fillRect(0, 0, C.W, C.H);

    ctx.save();
    ctx.globalAlpha = 0.06;
    ctx.strokeStyle = '#8db4ff';
    ctx.lineWidth = 1;
    for (let x = 80; x < C.W; x += 80) {
      ctx.beginPath();
      ctx.moveTo(x, C.TOP);
      ctx.lineTo(x, C.H);
      ctx.stroke();
    }
    for (let y = C.TOP + 40; y < C.H; y += 80) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(C.W, y);
      ctx.stroke();
    }
    ctx.restore();

    const g = ctx.createLinearGradient(0, C.TOP, 0, C.H);
    g.addColorStop(0, 'rgba(10,18,34,0.35)');
    g.addColorStop(1, 'rgba(2,4,10,0.72)');
    ctx.fillStyle = g;
    ctx.fillRect(0, C.TOP, C.W, C.H - C.TOP);

    ctx.strokeStyle = 'rgba(142,245,200,0.22)';
    ctx.setLineDash([3, 10]);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(C.WALL, C.TOP);
    ctx.lineTo(C.WALL, C.H);
    ctx.moveTo(C.W - C.WALL, C.TOP);
    ctx.lineTo(C.W - C.WALL, C.H);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = 'rgba(141,180,255,0.3)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(C.WALL, C.TOP);
    ctx.lineTo(C.W - C.WALL, C.TOP);
    ctx.stroke();

    const pulse = 0.5 + 0.5 * Math.sin((game.time || 0) * 3);
    ctx.fillStyle = U.rgba('#8ef5c8', 0.25 + 0.2 * pulse);
    ctx.fillRect(C.WALL, C.TOP - 3, 46, 3);
    ctx.fillRect(C.W - C.WALL - 46, C.TOP - 3, 46, 3);
  }

  function drawBrick(ctx, game, b) {
    const x = b.x;
    const y = b.y;
    const w = b.w;
    const h = b.h;
    const r = Math.min(7, h / 3);

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 3;

    if (b.type === 'cookie') {
      const g = ctx.createLinearGradient(x, y, x, y + h);
      g.addColorStop(0, '#4a3018');
      g.addColorStop(1, '#291a0d');
      U.roundRect(ctx, x, y, w, h, r);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#c98a4b';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.fillStyle = '#2a180b';
      const chips = [[0.16, 0.4], [0.34, 0.68], [0.52, 0.32], [0.72, 0.62], [0.86, 0.38]];
      chips.forEach(function (c, i) {
        const rr = 2.4 + (i % 2);
        ctx.beginPath();
        ctx.arc(x + w * c[0], y + h * c[1], rr, 0, TAU);
        ctx.fill();
      });

      ctx.fillStyle = '#f2d3a7';
      const fs = fitText(ctx, b.label, w - 22, 11, 800);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(b.label, x + w / 2, y + h / 2 + 1);

      for (let i = 0; i < b.maxHp; i++) {
        ctx.beginPath();
        ctx.arc(x + w - 12 - i * 10, y + 10, 3.2, 0, TAU);
        ctx.fillStyle = i < b.hp ? '#ffd166' : 'rgba(255,255,255,0.15)';
        ctx.fill();
      }

      if (b.hp < b.maxHp) {
        ctx.strokeStyle = 'rgba(20,10,4,0.85)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x + w * 0.32, y + 2);
        ctx.lineTo(x + w * 0.42, y + h * 0.5);
        ctx.lineTo(x + w * 0.36, y + h - 2);
        ctx.moveTo(x + w * 0.42, y + h * 0.5);
        ctx.lineTo(x + w * 0.56, y + h * 0.42);
        ctx.stroke();
      }
      void fs;
    } else if (b.type === 'ad') {
      U.roundRect(ctx, x, y, w, h, r);
      const g = ctx.createLinearGradient(x, y, x + w, y + h);
      g.addColorStop(0, '#ffd94d');
      g.addColorStop(1, '#ffb31f');
      ctx.fillStyle = g;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#5a3d00';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.save();
      U.roundRect(ctx, x, y, w, h, r);
      ctx.clip();
      ctx.strokeStyle = 'rgba(0,0,0,0.55)';
      ctx.lineWidth = 5;
      for (let i = -h; i < w + h; i += 16) {
        ctx.beginPath();
        ctx.moveTo(x + i, y + h);
        ctx.lineTo(x + i + h, y);
        ctx.stroke();
      }
      ctx.restore();

      ctx.fillStyle = '#141005';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitText(ctx, b.label, w - 20, 11, 900);
      ctx.fillText(b.label, x + w / 2, y + h / 2 + 1);

      ctx.fillStyle = 'rgba(20,16,5,0.5)';
      ctx.font = '800 7px ' + MONO;
      ctx.fillText('CIBLÉ', x + w / 2, y + h - 5);
    } else if (b.type === 'newsletter') {
      U.roundRect(ctx, x, y, w, h, 10);
      const g = ctx.createLinearGradient(x, y, x + w, y + h);
      g.addColorStop(0, '#0c3d2c');
      g.addColorStop(1, '#06231a');
      ctx.fillStyle = g;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#39d98a';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.strokeStyle = 'rgba(57,217,138,0.55)';
      ctx.lineWidth = 1.4;
      U.roundRect(ctx, x + 14, y + 16, 34, 24, 4);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + 14, y + 18);
      ctx.lineTo(x + 31, y + 30);
      ctx.lineTo(x + 48, y + 18);
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#d9ffe9';
      fitText(ctx, b.label, w - 76, 13, 800);
      ctx.fillText(b.label, x + 60, y + h / 2 - 7);

      ctx.fillStyle = 'rgba(142,245,200,0.75)';
      ctx.font = '700 8px ' + MONO;
      ctx.fillText(b.sub, x + 60, y + h / 2 + 11);

      U.roundRect(ctx, x + w - 74, y + h / 2 + 2, 60, 18, 9);
      ctx.fillStyle = '#39d98a';
      ctx.fill();
      ctx.fillStyle = '#032015';
      ctx.font = '800 8px ' + MONO;
      ctx.textAlign = 'center';
      ctx.fillText('S\'ABONNER', x + w - 44, y + h / 2 + 11);

      for (let i = 0; i < b.maxHp; i++) {
        ctx.beginPath();
        ctx.arc(x + 12 + i * 10, y + 10, 3.2, 0, TAU);
        ctx.fillStyle = i < b.hp ? '#39d98a' : 'rgba(255,255,255,0.15)';
        ctx.fill();
      }
    } else if (b.type === 'captcha') {
      const armed = game.captchaNext === b.order;
      U.roundRect(ctx, x, y, w, h, 8);
      ctx.fillStyle = armed ? '#0e1b2b' : '#0a101a';
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = armed ? U.rgba('#8ef5c8', 0.55 + 0.4 * Math.sin(game.time * 5)) : 'rgba(116,192,252,0.28)';
      ctx.lineWidth = armed ? 2.2 : 1.2;
      ctx.stroke();

      const lx = x + 16;
      const ly = y + h / 2;
      ctx.fillStyle = '#060b12';
      U.roundRect(ctx, lx, ly - 15, 16, 30, 5);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.18)';
      ctx.lineWidth = 1;
      ctx.stroke();
      const cols = ['#ff5c7a', '#ffd166', '#39d98a'];
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.arc(lx + 8, ly - 9 + i * 9, 3.3, 0, TAU);
        ctx.fillStyle = cols[i];
        ctx.globalAlpha = armed ? 0.95 : 0.4;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = armed ? '#d9ffe9' : 'rgba(200,220,240,0.6)';
      fitText(ctx, b.label, w - 44, 13, 800);
      ctx.fillText(b.label, x + 42, y + 17);
      ctx.fillStyle = armed ? '#8ef5c8' : 'rgba(116,192,252,0.5)';
      ctx.font = '700 7.5px ' + MONO;
      ctx.fillText(armed ? 'CLIQUEZ-MOI' : 'CAPTCHA', x + 42, y + 33);

      for (let i = 1; i <= 3; i++) {
        ctx.beginPath();
        ctx.arc(x + w - 12 - (3 - i) * 9, y + h - 9, 2.6, 0, TAU);
        ctx.fillStyle = i < game.captchaNext ? '#8ef5c8' :
          i === game.captchaNext ? '#ffd166' : 'rgba(255,255,255,0.18)';
        ctx.fill();
      }
    } else {
      U.roundRect(ctx, x, y, w, h, r);
      const g = ctx.createLinearGradient(x, y, x, y + h);
      g.addColorStop(0, '#16233a');
      g.addColorStop(1, '#0c1424');
      ctx.fillStyle = g;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(141,180,255,0.3)';
      ctx.lineWidth = 1;
      ctx.stroke();

      const idx = b.label.length % ACCENTS.length;
      ctx.fillStyle = ACCENTS[idx];
      ctx.globalAlpha = 0.85;
      ctx.fillRect(x, y + 4, 3, h - 8);
      ctx.globalAlpha = 1;

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#cfe0ff';
      fitText(ctx, b.label, w - 16, 9.5, 700);
      ctx.fillText(b.label, x + w / 2 + 2, y + h / 2 + 0.5);
    }

    if (b.hitFlash > 0) {
      U.roundRect(ctx, x, y, w, h, r);
      ctx.fillStyle = 'rgba(255,255,255,' + (b.hitFlash * 0.4) + ')';
      ctx.fill();
    }

    ctx.restore();
  }

  function drawPopups(ctx, game) {
    for (let i = 0; i < game.popups.length; i++) {
      const p = game.popups[i];
      const enter = Math.min(1, p.age * 5);
      const scale = p.closing > 0 ? Math.max(0, p.closing / 0.26) : U.lerp(0.4, 1, enter);
      const alpha = p.closing > 0 ? Math.max(0, p.closing / 0.26) : enter;
      const cx = p.x + p.w / 2;
      const cy = p.y + p.h / 2;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);
      ctx.translate(-cx, -cy);

      ctx.shadowColor = 'rgba(0,0,0,0.65)';
      ctx.shadowBlur = 22;
      ctx.shadowOffsetY = 10;
      U.roundRect(ctx, p.x, p.y, p.w, p.h, 8);
      ctx.fillStyle = '#eef2f9';
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.strokeStyle = '#070b12';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.save();
      U.roundRect(ctx, p.x, p.y, p.w, p.h, 8);
      ctx.clip();
      ctx.fillStyle = p.kind === 'news' ? '#d9f7e8' : '#e3e9f5';
      ctx.fillRect(p.x + 2, p.y + 2, p.w - 4, 26);
      ctx.restore();

      ctx.fillStyle = '#7d8aa3';
      for (let d = 0; d < 3; d++) {
        ctx.beginPath();
        ctx.arc(p.x + 12 + d * 8, p.y + 14, 2.4, 0, TAU);
        ctx.fill();
      }

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = p.kind === 'news' ? '#0a6640' : '#39445c';
      ctx.font = '800 8px ' + MONO;
      ctx.fillText(p.title, p.x + 38, p.y + 14);

      const adGrad = ctx.createLinearGradient(p.x, p.y + 30, p.x + p.w, p.y + p.h);
      if (p.kind === 'news') {
        adGrad.addColorStop(0, '#0b3a2a');
        adGrad.addColorStop(1, '#0f5c40');
      } else {
        adGrad.addColorStop(0, '#4b1546');
        adGrad.addColorStop(0.55, '#7a1d3d');
        adGrad.addColorStop(1, '#c23d2a');
      }
      ctx.fillStyle = adGrad;
      ctx.fillRect(p.x + 8, p.y + 32, p.w - 16, p.h - 40);

      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.font = '900 34px ' + MONO;
      ctx.globalAlpha = 0.16;
      ctx.textAlign = 'right';
      ctx.fillText(p.kind === 'news' ? 'MAIL' : 'PUB', p.x + p.w - 16, p.y + 66);
      ctx.textAlign = 'left';
      ctx.globalAlpha = 1;

      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.font = '800 7.5px ' + MONO;
      ctx.fillText(p.kind === 'news' ? 'OFFRE EXCLUSIVE' : 'CONTENU SPONSORISÉ', p.x + 16, p.y + 48);

      ctx.fillStyle = '#ffffff';
      fitText(ctx, p.text, p.w - 34, 11.5, 700, '"Segoe UI", Arial, sans-serif');
      ctx.fillText(p.text, p.x + 16, p.y + p.h - 46);

      const btnW = p.w - 34;
      U.roundRect(ctx, p.x + 16, p.y + p.h - 30, btnW, 20, 4);
      ctx.fillStyle = p.kind === 'news' ? '#2ecc71' : '#ffcf3f';
      ctx.fill();
      ctx.fillStyle = '#10131a';
      ctx.font = '800 8.5px ' + MONO;
      ctx.textAlign = 'center';
      ctx.fillText(p.cta, p.x + 16 + btnW / 2, p.y + p.h - 20);

      const xp = game.popupX(p);
      const pulse = 0.6 + 0.4 * Math.sin(p.age * 6);
      ctx.beginPath();
      ctx.arc(xp.x, xp.y, 18, 0, TAU);
      ctx.strokeStyle = U.rgba('#ff5c7a', 0.25 + 0.25 * pulse);
      ctx.setLineDash([3, 4]);
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.arc(xp.x, xp.y, 11, 0, TAU);
      ctx.fillStyle = '#ff5c7a';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(xp.x - 3.5, xp.y - 3.5);
      ctx.lineTo(xp.x + 3.5, xp.y + 3.5);
      ctx.moveTo(xp.x + 3.5, xp.y - 3.5);
      ctx.lineTo(xp.x - 3.5, xp.y + 3.5);
      ctx.stroke();

      ctx.restore();
    }
  }

  function drawPowerup(ctx, pu) {
    const x = pu.x;
    const y = pu.y + Math.sin(pu.age * 5 + pu.bob) * 3;
    const color = pu.type === 'adblock' ? '#ff5c7a' : pu.type === 'dark' ? '#a99bff' : '#8ef5c8';
    const label = pu.type === 'adblock' ? 'ADBLOCK' : pu.type === 'dark' ? 'DARK' : 'CTRL+Z';

    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = 18;
    U.roundRect(ctx, x - 39, y - 15, 78, 30, 15);
    ctx.fillStyle = 'rgba(8,14,24,0.92)';
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.fillStyle = color;
    if (pu.type === 'adblock') {
      ctx.beginPath();
      ctx.moveTo(x - 26, y - 8);
      ctx.lineTo(x - 18, y - 8);
      ctx.lineTo(x - 18, y + 1);
      ctx.quadraticCurveTo(x - 18, y + 7, x - 26, y + 9);
      ctx.quadraticCurveTo(x - 34, y + 7, x - 34, y + 1);
      ctx.lineTo(x - 34, y - 8);
      ctx.closePath();
      ctx.fill();
    } else if (pu.type === 'dark') {
      ctx.beginPath();
      ctx.arc(x - 25, y, 7, 0, TAU);
      ctx.fill();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x - 21, y - 3, 6, 0, TAU);
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    } else {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x - 25, y, 6, -0.4, Math.PI * 1.3);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x - 31, y - 5);
      ctx.lineTo(x - 27, y - 9);
      ctx.lineTo(x - 23, y - 5);
      ctx.stroke();
    }

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#f2f8ff';
    ctx.font = '800 9px ' + MONO;
    ctx.fillText(label, x - 10, y + 0.5);
    ctx.restore();
  }

  function drawPaddle(ctx, game) {
    const p = game.paddle;
    const squash = 1 + p.squash * 0.18;
    ctx.save();
    ctx.translate(p.x, C.PADDLE_Y + p.h / 2);
    ctx.scale(1 + p.squash * 0.06, squash);

    ctx.shadowColor = '#8ef5c8';
    ctx.shadowBlur = 18;
    U.roundRect(ctx, -p.w / 2, -p.h / 2, p.w, p.h, 9);
    const g = ctx.createLinearGradient(-p.w / 2, 0, p.w / 2, 0);
    g.addColorStop(0, '#d8fff0');
    g.addColorStop(0.55, '#f4fffb');
    g.addColorStop(1, '#b9e6d6');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(6,12,20,0.9)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    U.roundRect(ctx, -p.w / 2 + 2, -p.h / 2 + 2, 30, p.h - 4, 6);
    ctx.fillStyle = '#ff5c7a';
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(-p.w / 2 + 17, -6);
    ctx.lineTo(-p.w / 2 + 9, 7);
    ctx.lineTo(-p.w / 2 + 15, 6);
    ctx.lineTo(-p.w / 2 + 12, 13);
    ctx.lineTo(-p.w / 2 + 16, 14);
    ctx.lineTo(-p.w / 2 + 19, 7);
    ctx.lineTo(-p.w / 2 + 24, 11);
    ctx.closePath();
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#0a1a14';
    ctx.font = '900 8.5px ' + MONO;
    ctx.fillText('ADBLOCK', 12, 0.5);
    ctx.fillStyle = 'rgba(10,26,20,0.45)';
    ctx.font = '700 6.5px ' + MONO;
    ctx.fillText('CLIC = INJECTER', 12, 8);

    ctx.restore();
  }

  function drawAim(ctx, game) {
    if (!game.serving) return;
    const b = game.ball;
    const len = 130;
    const ex = b.x + Math.cos(game.aimAngle) * len;
    const ey = b.y + Math.sin(game.aimAngle) * len;
    const pulse = 0.55 + 0.45 * Math.sin(game.time * 5);

    ctx.save();
    ctx.globalAlpha = pulse;
    ctx.setLineDash([5, 8]);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#8ef5c8';
    ctx.beginPath();
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.moveTo(ex, ey);
    ctx.lineTo(ex - Math.cos(game.aimAngle - 0.4) * 10, ey - Math.sin(game.aimAngle - 0.4) * 10);
    ctx.moveTo(ex, ey);
    ctx.lineTo(ex - Math.cos(game.aimAngle + 0.4) * 10, ey - Math.sin(game.aimAngle + 0.4) * 10);
    ctx.stroke();

    ctx.globalAlpha = 0.9;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#d9ffe9';
    ctx.font = '800 12px ' + MONO;
    const lx = U.clamp(ex, 80, C.W - 80);
    const ly = U.clamp(ey - 14, C.TOP + 22, C.H - 60);
    ctx.fillText('CLIC / ESPACE · INJECTER', lx, ly);

    ctx.globalAlpha = 0.6;
    ctx.font = '700 9px ' + MONO;
    ctx.fillStyle = '#8ef5c8';
    ctx.fillText('SOURIS : VISER · A/D : BOUGER', b.x, Math.min(b.y + 34, C.H - 40));
    ctx.restore();
  }

  function drawBall(ctx, game) {
    const b = game.ball;
    for (let i = 0; i < b.trail.length; i++) {
      const t = b.trail[i];
      const a = t.life / t.max;
      ctx.globalAlpha = a * 0.32;
      ctx.fillStyle = '#8ef5c8';
      ctx.beginPath();
      ctx.arc(t.x, t.y, b.r * (0.25 + a * 0.65), 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.save();
    ctx.shadowColor = '#8ef5c8';
    ctx.shadowBlur = 22;
    const g = ctx.createRadialGradient(b.x - 3, b.y - 3, 1, b.x, b.y, b.r);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.45, '#d9ffe9');
    g.addColorStop(1, '#39d98a');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, TAU);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r + 2.5, 0, TAU);
    ctx.stroke();
    ctx.restore();
  }

  function drawBoss(ctx, game) {
    const boss = game.boss;
    if (!boss) return;
    const boxes = game.bossBoxes();
    const dead = boss.dead;
    const fade = dead ? Math.max(0, boss.explode / 1.7) : 1;

    const glow = ctx.createRadialGradient(C.W / 2, 240, 40, C.W / 2, 240, 420);
    glow.addColorStop(0, U.rgba('#ff5c7a', 0.14 + 0.06 * Math.sin(game.time * 4)));
    glow.addColorStop(1, 'rgba(255,60,90,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, C.TOP, C.W, 460);

    ctx.save();
    ctx.globalAlpha = fade;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    boxes.forEach(function (box, i) {
      const cx = box.x + box.w / 2;
      const cy = box.y + box.h / 2;
      const isZero = box.ch === '0';
      const jitter = isZero ? 0 : 0;
      const wobble = isZero ? 0 : Math.sin(game.time * 2 + i) * 1.5;

      ctx.save();
      ctx.translate(cx + (boss.hitFlash > 0 ? U.rand(-4, 4) : 0) + jitter, cy + wobble);

      ctx.font = '900 ' + (box.h - 6) + 'px "Arial Black", Impact, sans-serif';
      const grad = ctx.createLinearGradient(0, -box.h / 2, 0, box.h / 2);
      if (isZero) {
        grad.addColorStop(0, '#ffd0d9');
        grad.addColorStop(0.4, '#ff5c7a');
        grad.addColorStop(1, '#8c1028');
        ctx.shadowColor = '#ff5c7a';
        ctx.shadowBlur = 34 + 10 * Math.sin(game.time * 5);
      } else {
        grad.addColorStop(0, '#3a4a63');
        grad.addColorStop(0.5, '#1a2438');
        grad.addColorStop(1, '#0a101c');
        ctx.shadowColor = 'rgba(0,0,0,0.6)';
        ctx.shadowBlur = 14;
      }
      ctx.fillStyle = grad;
      ctx.fillText(box.ch, 0, 4);
      ctx.shadowBlur = 0;
      ctx.strokeStyle = isZero ? 'rgba(255,170,185,0.55)' : 'rgba(141,180,255,0.26)';
      ctx.lineWidth = 2;
      ctx.strokeText(box.ch, 0, 4);

      if (!isZero) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(-box.w / 2 + 10, -box.h / 2 + 10, box.w - 20, box.h - 20);
        ctx.clip();
        ctx.globalAlpha = 0.1;
        ctx.strokeStyle = '#ffd166';
        ctx.lineWidth = 8;
        for (let k = -box.h; k < box.w + box.h; k += 22) {
          ctx.beginPath();
          ctx.moveTo(-box.w / 2 + k, box.h / 2);
          ctx.lineTo(-box.w / 2 + k + box.h, -box.h / 2);
          ctx.stroke();
        }
        ctx.restore();
        ctx.globalAlpha = 1;
        ctx.fillStyle = 'rgba(141,180,255,0.55)';
        ctx.font = '800 9px ' + MONO;
        ctx.fillText('VERROUILLÉ', 0, box.h / 2 - 14);
      } else {
        ctx.fillStyle = 'rgba(255,220,230,0.85)';
        ctx.font = '800 9px ' + MONO;
        ctx.fillText('FAILLE', 0, box.h / 2 - 16);

        for (let c = 0; c < 3 - boss.hp; c++) {
          ctx.strokeStyle = 'rgba(20,4,10,0.8)';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(-30 + c * 16, -70);
          ctx.lineTo(-8 + c * 20, -20);
          ctx.lineTo(-24 + c * 18, 34);
          ctx.moveTo(-8 + c * 20, -20);
          ctx.lineTo(20 + c * 12, -6);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(0, 0, box.w * 0.72 + Math.sin(game.time * 4) * 3, 0, TAU);
        ctx.strokeStyle = 'rgba(255,92,122,0.35)';
        ctx.setLineDash([4, 9]);
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.setLineDash([]);
      }

      if (boss.hitFlash > 0) {
        ctx.globalAlpha = boss.hitFlash * 0.5;
        ctx.fillStyle = '#ffffff';
        ctx.fillText(box.ch, 0, 4);
        ctx.globalAlpha = 1;
      }
      ctx.restore();
    });

    ctx.restore();

    if (!dead) {
      const pips = [];
      for (let i = 0; i < boss.maxHp; i++) pips.push(i < boss.hp);
      const barW = 210;
      const bx = C.W / 2 - barW / 2;
      ctx.fillStyle = 'rgba(4,8,16,0.8)';
      U.roundRect(ctx, bx - 12, C.TOP + 8, barW + 24, 30, 15);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,92,122,0.4)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ff9ec4';
      ctx.font = '800 8px ' + MONO;
      ctx.fillText('BUG 404 · INTÉGRITÉ', bx, C.TOP + 18);
      for (let i = 0; i < boss.maxHp; i++) {
        U.roundRect(ctx, bx + i * 68, C.TOP + 24, 60, 5, 3);
        ctx.fillStyle = pips[i] ? '#ff5c7a' : 'rgba(255,92,122,0.18)';
        ctx.fill();
      }
    }
  }

  function drawVignette(ctx, game) {
    const vg = ctx.createRadialGradient(C.W / 2, C.H * 0.46, C.H * 0.38, C.W / 2, C.H * 0.46, 720);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(0,0,0,0.62)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, C.W, C.H);

    if (game.lives <= 1 && game.state === 'playing') {
      const d = 0.1 + 0.05 * Math.sin(game.time * 5);
      const dg = ctx.createRadialGradient(C.W / 2, C.H / 2, C.H * 0.3, C.W / 2, C.H / 2, 700);
      dg.addColorStop(0, 'rgba(255,40,70,0)');
      dg.addColorStop(1, 'rgba(255,40,70,' + d + ')');
      ctx.fillStyle = dg;
      ctx.fillRect(0, 0, C.W, C.H);
    }
  }

  function drawGlitch(ctx, game) {
    let amount = game.coreFlash * 0.7;
    if (game.boss && game.boss.dead) amount = Math.max(amount, 0.6);
    if (game.lives <= 1) amount = Math.max(amount, 0.12);
    if (amount <= 0.05) return;

    ctx.save();
    const bars = Math.floor(3 + amount * 9);
    for (let i = 0; i < bars; i++) {
      const y = U.rand(0, C.H);
      const h = U.rand(1, 5 + amount * 14);
      ctx.globalAlpha = U.rand(0.03, 0.12) * amount * 2;
      ctx.fillStyle = U.choice(['#8ef5c8', '#ff5c7a', '#8db4ff', '#ffffff']);
      ctx.fillRect(U.rand(-20, 20), y, C.W, h);
    }
    if (Math.random() < amount * 0.5) {
      ctx.globalAlpha = 0.08 * amount;
      ctx.fillStyle = '#ff5c7a';
      ctx.fillRect(0, U.rand(0, C.H), C.W, U.rand(1, 3));
    }
    ctx.restore();
  }

  const Renderer = {
    draw: function (ctx, game) {
      const dpr = game.dpr || 1;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, C.W, C.H);
      if (game.state === 'menu') return;

      drawBackground(ctx, game);

      ctx.save();
      if (game.shake > 0.2) {
        ctx.translate(U.rand(-game.shake, game.shake) * 0.6, U.rand(-game.shake, game.shake) * 0.45);
      }

      for (let i = 0; i < game.bricks.length; i++) drawBrick(ctx, game, game.bricks[i]);
      if (game.boss) drawBoss(ctx, game);
      drawPopups(ctx, game);
      for (let i = 0; i < game.powerups.length; i++) drawPowerup(ctx, game.powerups[i]);
      drawPaddle(ctx, game);
      drawAim(ctx, game);
      drawBall(ctx, game);

      PB.FX.drawParticles(ctx);
      PB.FX.drawTexts(ctx);
      ctx.restore();

      drawVignette(ctx, game);
      drawGlitch(ctx, game);
    }
  };

  PB.Renderer = Renderer;
})(window.PB);
