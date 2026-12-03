window.PB = window.PB || {};

(function (PB) {
  'use strict';

  const C = PB.CFG;
  const U = PB.U;
  const TAU = U.TAU;

  function Game(canvas, hooks) {
    this.canvas = canvas;
    this.hooks = hooks || {};
    this.keys = { left: false, right: false };
    this.dpr = 1;

    this.state = 'menu';
    this.level = PB.LEVELS[0];
    this.levelIndex = 0;
    this.bricks = [];
    this.popups = [];
    this.powerups = [];
    this.boss = null;
    this.targetCounts = {};

    this.score = 0;
    this.lives = C.LIVES;
    this.combo = 0;
    this.comboTimer = 0;
    this.time = 0;
    this.zoneTime = 0;

    this.paddle = {
      x: C.W / 2,
      targetX: C.W / 2,
      w: C.PADDLE_W,
      h: C.PADDLE_H,
      squash: 0
    };
    this.ball = {
      x: C.W / 2,
      y: C.PADDLE_Y - C.BALL_R - 2,
      vx: 0,
      vy: 0,
      r: C.BALL_R,
      trail: []
    };
    this.serving = true;
    this.aimAngle = -Math.PI / 2;

    this.popupTimer = 0;
    this.popupSeq = 0;
    this.popupFailSafe = 0;
    this.captchaNext = 1;
    this.captchaSolved = false;
    this.slowTimer = 0;
    this.shake = 0;
    this.coreFlash = 0;
    this.clearTimer = 0;
    this.autoCloseTimer = 0;
    this.zonesCleared = 0;

    this.metrics = { bricks: 0, popups: 0, captchas: 0 };
  }

  Game.prototype.multiplier = function () {
    return 1 + Math.min(4, Math.floor(this.combo / 4));
  };

  Game.prototype.ballSpeed = function () {
    const zone = this.level ? this.level.speed : 1;
    const slow = this.slowTimer > 0 ? 0.78 : 1;
    const boss = this.boss ? 1.03 : 1;
    return C.BASE_SPEED * zone * slow * boss;
  };

  Game.prototype.startRun = function () {
    this.score = 0;
    this.lives = C.LIVES;
    this.combo = 0;
    this.comboTimer = 0;
    this.time = 0;
    this.zonesCleared = 0;
    this.metrics = { bricks: 0, popups: 0, captchas: 0 };
    this.slowTimer = 0;
    this.powerups = [];
    this.levelIndex = 0;
    PB.FX.clear();
    this.loadZone(0);
    if (this.hooks.onDark) this.hooks.onDark(false);
    PB.Audio.start();
    PB.Audio.startMusic();
  };

  Game.prototype.loadZone = function (index) {
    this.levelIndex = index;
    this.level = PB.LEVELS[index];
    this.bricks = this.level.build();
    this.popups = [];
    this.powerups = [];
    this.boss = null;
    this.targetCounts = {};
    this.bricks.forEach(function (b) {
      this.targetCounts[b.target] = (this.targetCounts[b.target] || 0) + 1;
    }, this);
    this.captchaNext = 1;
    this.captchaSolved = false;
    this.zoneTime = 0;
    this.popupTimer = this.level.popupEvery ? this.level.popupEvery * 0.75 : 0;
    this.popupFailSafe = 0;
    this.clearTimer = 0;
    this.autoCloseTimer = 0;
    this.serving = true;
    this.aimAngle = -Math.PI / 2;
    this.ball.trail.length = 0;
    this.ball.x = this.paddle.x;
    this.ball.y = C.PADDLE_Y - C.BALL_R - 2;
    this.ball.vx = 0;
    this.ball.vy = 0;
    this.state = 'playing';
    if (this.hooks.onZoneStart) this.hooks.onZoneStart(this.level, index);
  };

  Game.prototype.loadBoss = function () {
    this.levelIndex = PB.LEVELS.length - 1;
    this.level = PB.LEVELS[this.levelIndex];
    this.bricks = [];
    this.popups = [];
    this.powerups = [];
    this.targetCounts = {};
    this.boss = {
      hp: PB.BOSS.hp,
      maxHp: PB.BOSS.hp,
      x: C.W / 2,
      y: PB.BOSS.y,
      dir: 1,
      t: 0,
      hitFlash: 0,
      dead: false,
      explode: 1.6
    };
    this.captchaNext = 1;
    this.zoneTime = 0;
    this.popupTimer = 2.2;
    this.popupFailSafe = 0;
    this.clearTimer = 0;
    this.serving = true;
    this.aimAngle = -Math.PI / 2;
    this.ball.trail.length = 0;
    this.ball.x = this.paddle.x;
    this.ball.y = C.PADDLE_Y - C.BALL_R - 2;
    this.ball.vx = 0;
    this.ball.vy = 0;
    this.state = 'playing';
    if (this.hooks.onZoneStart) this.hooks.onZoneStart(this.level, this.levelIndex);
    if (this.hooks.onBossStart) this.hooks.onBossStart(this.boss);
  };

  Game.prototype.nextZone = function () {
    if (this.state !== 'clear') return;
    const next = this.levelIndex + 1;
    if (next >= PB.LEVELS.length - 1) {
      this.loadBoss();
    } else {
      this.loadZone(next);
    }
  };

  Game.prototype.setPaddleTarget = function (x) {
    this.paddle.targetX = U.clamp(x, C.WALL + this.paddle.w / 2, C.W - C.WALL - this.paddle.w / 2);
  };

  Game.prototype.movePaddle = function (dir) {
    this.paddle.targetX = U.clamp(
      this.paddle.targetX + dir * 720 * 0.016,
      C.WALL + this.paddle.w / 2,
      C.W - C.WALL - this.paddle.w / 2
    );
  };

  Game.prototype.setAimFromPoint = function (px, py) {
    if (!this.serving) return;
    const a = Math.atan2(py - this.ball.y, px - this.ball.x);
    this.aimAngle = U.clamp(a, -Math.PI + 0.4, -0.4);
  };

  Game.prototype.launch = function () {
    if (this.state !== 'playing' || !this.serving) return;
    const s = this.ballSpeed();
    this.ball.vx = Math.cos(this.aimAngle) * s;
    this.ball.vy = Math.sin(this.aimAngle) * s;
    if (Math.abs(this.ball.vy) < 120) {
      this.ball.vy = -Math.sqrt(Math.max(0, s * s - this.ball.vx * this.ball.vx));
    }
    this.serving = false;
    PB.Audio.launch();
  };

  Game.prototype.update = function (dt) {
    if (this.state !== 'playing') return;

    this.time += dt;
    this.zoneTime += dt;

    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) {
        this.combo = 0;
        this.comboTimer = 0;
      }
    }

    if (this.slowTimer > 0) {
      this.slowTimer -= dt;
      if (this.slowTimer <= 0) {
        this.slowTimer = 0;
        if (this.hooks.onDark) this.hooks.onDark(false);
        if (this.hooks.onToast) this.hooks.onToast('DARK MODE : OFF', 'info');
      }
    }

    if (this.shake > 0.01) this.shake *= Math.pow(0.001, dt);
    else this.shake = 0;
    if (this.coreFlash > 0) this.coreFlash = Math.max(0, this.coreFlash - dt * 2.4);

    this.updatePaddle(dt);
    this.updateBricks(dt);
    if (this.boss) this.updateBoss(dt);
    this.updatePopups(dt);
    this.updatePowerups(dt);

    if (this.serving) {
      this.ball.x = this.paddle.x;
      this.ball.y = C.PADDLE_Y - C.BALL_R - 2;
      this.ball.vx = 0;
      this.ball.vy = 0;
    } else {
      this.moveBall(dt);
    }

    this.updateTrail(dt);
    this.spawnPopups(dt);
    this.autoClosePopups(dt);
    this.checkClear(dt);
    PB.FX.update(dt);
  };

  Game.prototype.updatePaddle = function (dt) {
    if (this.keys.left) this.setPaddleTarget(this.paddle.targetX - 760 * dt);
    if (this.keys.right) this.setPaddleTarget(this.paddle.targetX + 760 * dt);
    this.paddle.x += (this.paddle.targetX - this.paddle.x) * Math.min(1, dt * 16);
    this.paddle.squash = Math.max(0, this.paddle.squash - dt * 5);
  };

  Game.prototype.updateBricks = function (dt) {
    for (let i = 0; i < this.bricks.length; i++) {
      const b = this.bricks[i];
      if (b.hitFlash > 0) b.hitFlash = Math.max(0, b.hitFlash - dt * 5);
      if (b.type === 'ad' && b.drift) {
        b.x = U.clamp(
          b.baseX + Math.sin(this.zoneTime * 1.25 + b.phase) * b.drift,
          C.WALL + 4,
          C.W - C.WALL - b.w - 4
        );
      }
    }
  };

  Game.prototype.updateBoss = function (dt) {
    const boss = this.boss;
    if (!boss) return;
    boss.t += dt;
    if (boss.hitFlash > 0) boss.hitFlash = Math.max(0, boss.hitFlash - dt * 3);
    if (boss.dead) {
      boss.explode -= dt;
      if (boss.explode <= 0) this.winRun();
      return;
    }
    boss.x += boss.dir * 62 * dt;
    if (boss.x > 645) {
      boss.x = 645;
      boss.dir = -1;
    } else if (boss.x < 355) {
      boss.x = 355;
      boss.dir = 1;
    }
    boss.y = PB.BOSS.y + Math.sin(boss.t * 1.25) * 9;
  };

  Game.prototype.moveBall = function (dt) {
    const b = this.ball;
    const speed = Math.hypot(b.vx, b.vy) || this.ballSpeed();
    const steps = U.clamp(Math.ceil((speed * dt) / (b.r * 1.6)), 1, 5);
    const step = dt / steps;

    for (let s = 0; s < steps; s++) {
      b.x += b.vx * step;
      b.y += b.vy * step;

      if (b.x - b.r < C.WALL) {
        b.x = C.WALL + b.r;
        b.vx = Math.abs(b.vx);
        PB.Audio.wall();
      } else if (b.x + b.r > C.W - C.WALL) {
        b.x = C.W - C.WALL - b.r;
        b.vx = -Math.abs(b.vx);
        PB.Audio.wall();
      }
      if (b.y - b.r < C.TOP) {
        b.y = C.TOP + b.r;
        b.vy = Math.abs(b.vy);
        PB.Audio.wall();
      }

      this.collidePaddle();
      if (this.boss) this.collideBoss();
      this.collideBricks();
      this.collidePopups();

      if (b.y - b.r > C.H + 8) {
        this.lifeLost();
        return;
      }
    }

    this.normalizeBall();
  };

  Game.prototype.normalizeBall = function () {
    const b = this.ball;
    const target = this.ballSpeed();
    const mag = Math.hypot(b.vx, b.vy) || 1;
    b.vx = (b.vx / mag) * target;
    b.vy = (b.vy / mag) * target;
  };

  Game.prototype.collidePaddle = function () {
    const b = this.ball;
    const p = this.paddle;
    if (b.vy <= 0) return;
    const top = C.PADDLE_Y;
    if (b.y + b.r < top || b.y - b.r > top + p.h) return;
    if (Math.abs(b.x - p.x) > p.w / 2 + b.r) return;

    b.y = top - b.r;
    const rel = U.clamp((b.x - p.x) / (p.w / 2), -1, 1);
    const angle = -Math.PI / 2 + rel * 1.02;
    const s = this.ballSpeed();
    b.vx = Math.cos(angle) * s;
    b.vy = Math.sin(angle) * s;
    if (b.vy > -80) b.vy = -80;
    p.squash = 1;
    this.comboTimer = Math.max(this.comboTimer, 0.6);
    PB.Audio.paddle();
    PB.FX.burst(b.x, top, '#8ef5c8', 4, { gravity: 300, maxSpeed: 90, maxSize: 2.4, life: 0.3 });
  };

  Game.prototype.collideBricks = function () {
    const b = this.ball;
    for (let i = 0; i < this.bricks.length; i++) {
      const brick = this.bricks[i];
      const cx = U.clamp(b.x, brick.x, brick.x + brick.w);
      const cy = U.clamp(b.y, brick.y, brick.y + brick.h);
      const dx = b.x - cx;
      const dy = b.y - cy;
      if (dx * dx + dy * dy > b.r * b.r) continue;

      const ox = (brick.w / 2 + b.r) - Math.abs(b.x - (brick.x + brick.w / 2));
      const oy = (brick.h / 2 + b.r) - Math.abs(b.y - (brick.y + brick.h / 2));
      if (ox < oy) {
        b.vx = b.x < brick.x + brick.w / 2 ? -Math.abs(b.vx) : Math.abs(b.vx);
        b.x += b.x < brick.x + brick.w / 2 ? -ox : ox;
      } else {
        b.vy = b.y < brick.y + brick.h / 2 ? -Math.abs(b.vy) : Math.abs(b.vy);
        b.y += b.y < brick.y + brick.h / 2 ? -oy : oy;
      }

      this.hitBrick(brick);
      return;
    }
  };

  Game.prototype.hitBrick = function (brick) {
    brick.hitFlash = 1;
    if (brick.type === 'captcha') {
      this.hitCaptcha(brick);
      return;
    }
    this.damageBrick(brick);
  };

  Game.prototype.damageBrick = function (brick, opts) {
    const o = opts || {};
    if (!this.bricks.includes(brick)) return;

    if (!o.force) {
      brick.hp -= 1;
      if (brick.hp > 0) {
        PB.Audio.brickHit();
        PB.FX.burst(brick.x + brick.w / 2, brick.y + brick.h / 2, '#ffd166', 4, {
          maxSpeed: 120, maxSize: 2.4, life: 0.35
        });
        if (this.hooks.onTargetHit) this.hooks.onTargetHit(brick.target);
        return;
      }
    }

    this.destroyBrick(brick, o);
  };

  Game.prototype.destroyBrick = function (brick, opts) {
    const o = opts || {};
    const idx = this.bricks.indexOf(brick);
    if (idx < 0) return;
    this.bricks.splice(idx, 1);
    this.metrics.bricks++;

    const base = {
      banner: 60,
      cookie: 100,
      ad: 80,
      newsletter: 180,
      captcha: 150
    }[brick.type] || 60;

    if (!o.noScore) {
      this.score += Math.round(base * this.multiplier());
      this.combo += 1;
      this.comboTimer = 2.4;
    }

    if (this.targetCounts[brick.target] !== undefined) {
      this.targetCounts[brick.target] -= 1;
      if (this.targetCounts[brick.target] <= 0) {
        delete this.targetCounts[brick.target];
        if (this.hooks.onTargetGone) this.hooks.onTargetGone(brick.target);
        if (this.hooks.onToast && !o.power) {
          this.hooks.onToast('DOM · <#' + brick.target + '> supprimé', 'dom');
        }
      } else if (this.hooks.onTargetHit) {
        this.hooks.onTargetHit(brick.target);
      }
    }

    const cx = brick.x + brick.w / 2;
    const cy = brick.y + brick.h / 2;
    const color = brick.type === 'cookie' ? '#d9a066' :
      brick.type === 'ad' ? '#ffd23f' :
      brick.type === 'newsletter' ? '#39d98a' :
      brick.type === 'captcha' ? '#74c0fc' : '#8db4ff';

    PB.FX.burst(cx, cy, color, brick.type === 'cookie' || brick.type === 'newsletter' ? 22 : 11, {
      minSpeed: 50, maxSpeed: 280, maxSize: 4.5, life: 0.85, gravity: 700
    });
    PB.FX.text(cx, cy - 8, '+' + Math.round((o.noScore ? 0 : base * this.multiplier())), color, 14);

    if (brick.type === 'cookie') {
      PB.Audio.cookie();
      this.shake = Math.max(this.shake, 3.5);
    } else if (brick.type === 'newsletter') {
      this.shake = Math.max(this.shake, 5);
      PB.Audio.popupClose();
    } else if (brick.type === 'ad') {
      PB.Audio.brickBreak();
      if (!o.power && this.level.popupEvery && this.popups.length < this.level.popupMax && Math.random() < 0.3) {
        this.spawnPopup();
      }
    } else {
      PB.Audio.brickBreak();
    }

    if (!o.power) {
      if (brick.type === 'newsletter') {
        this.dropPowerup(cx, cy);
        this.dropPowerup(cx + 36, cy);
      } else if (brick.type === 'captcha') {
        if (this.captchaNext > 3) {
          this.dropPowerup(cx, cy);
        }
      } else if (Math.random() < 0.2) {
        this.dropPowerup(cx, cy);
      }
    }
  };

  Game.prototype.hitCaptcha = function (brick) {
    if (brick.order === this.captchaNext) {
      this.captchaNext += 1;
      this.score += Math.round(150 * this.multiplier());
      this.combo += 1;
      this.comboTimer = 2.4;
      PB.Audio.captchaOk();
      PB.FX.text(brick.x + brick.w / 2, brick.y - 6, 'HUMAIN ✓', '#8ef5c8', 15);

      const solved = this.captchaNext > 3;
      if (solved) {
        this.captchaSolved = true;
        this.metrics.captchas++;
        this.score += 400;
        PB.FX.text(C.W / 2, 250, 'CAPTCHA RÉSOLU · +400', '#8ef5c8', 20);
        if (this.hooks.onToast) this.hooks.onToast('CAPTCHA RÉSOLU · JE NE SUIS PAS UN ROBOT', 'good');
      }
      this.destroyBrick(brick, { noScore: true });
      return;
    }

    PB.Audio.captchaError();
    this.shake = Math.max(this.shake, 6);
    this.bricks.forEach(function (b) { if (b.type === 'captcha') b.hitFlash = 1; });
    PB.FX.burst(brick.x + brick.w / 2, brick.y + brick.h / 2, '#ff5c7a', 14, {
      maxSpeed: 200, life: 0.5
    });
    PB.FX.text(brick.x + brick.w / 2, brick.y - 8, 'ORDRE : 1 → 2 → 3', '#ff5c7a', 15);
    if (this.hooks.onToast) this.hooks.onToast('CAPTCHA : L\'ORDRE EST FEU 1 → 2 → 3', 'bad');
  };

  Game.prototype.collideBoss = function () {
    const boss = this.boss;
    if (!boss || boss.dead) return;
    const b = this.ball;
    const boxes = this.bossBoxes();
    for (let i = 0; i < boxes.length; i++) {
      const box = boxes[i];
      const cx = U.clamp(b.x, box.x, box.x + box.w);
      const cy = U.clamp(b.y, box.y, box.y + box.h);
      const dx = b.x - cx;
      const dy = b.y - cy;
      if (dx * dx + dy * dy > b.r * b.r) continue;

      const ox = (box.w / 2 + b.r) - Math.abs(b.x - (box.x + box.w / 2));
      const oy = (box.h / 2 + b.r) - Math.abs(b.y - (box.y + box.h / 2));
      if (ox < oy) {
        b.vx = b.x < box.x + box.w / 2 ? -Math.abs(b.vx) : Math.abs(b.vx);
        b.x += b.x < box.x + box.w / 2 ? -ox : ox;
      } else {
        b.vy = b.y < box.y + box.h / 2 ? -Math.abs(b.vy) : Math.abs(b.vy);
        b.y += b.y < box.y + box.h / 2 ? -oy : oy;
      }

      if (box.ch === '0') {
        this.hitBossCore();
      } else {
        PB.Audio.brickHit();
        PB.FX.burst(cx, cy, '#8db4ff', 5, { maxSpeed: 120, life: 0.3 });
      }
      return;
    }
  };

  Game.prototype.bossBoxes = function () {
    const boss = this.boss;
    if (!boss) return [];
    const B = PB.BOSS;
    const total = B.w * 3 + B.gap * 2;
    const left = boss.x - total / 2;
    return B.digits.map(function (ch, i) {
      return {
        ch: ch,
        x: left + i * (B.w + B.gap),
        y: boss.y,
        w: B.w,
        h: B.h
      };
    });
  };

  Game.prototype.hitBossCore = function () {
    const boss = this.boss;
    if (!boss || boss.dead) return;
    boss.hp -= 1;
    boss.hitFlash = 1;
    this.score += Math.round(500 * this.multiplier());
    this.combo += 2;
    this.comboTimer = 2.4;
    this.shake = Math.max(this.shake, 11);
    this.coreFlash = 1;
    PB.Audio.bossHit();
    PB.FX.burst(boss.x, boss.y + PB.BOSS.h / 2, '#ff5c7a', 30, {
      maxSpeed: 340, maxSize: 5, life: 0.9
    });
    if (this.hooks.onBossHit) this.hooks.onBossHit(boss.hp);

    if (boss.hp <= 0) {
      boss.dead = true;
      boss.explode = 1.7;
      this.popups.slice().forEach(function (p) { p.closing = Math.min(p.closing || 0.01, 0.2); });
      PB.Audio.bossDown();
      this.shake = 18;
      if (this.hooks.onBossDown) this.hooks.onBossDown();
    } else {
      this.spawnPopup();
    }
  };

  Game.prototype.updateTrail = function (dt) {
    const t = this.ball.trail;
    for (let i = t.length - 1; i >= 0; i--) {
      t[i].life -= dt;
      if (t[i].life <= 0) t.splice(i, 1);
    }
    if (!this.serving && this.state === 'playing') {
      t.push({ x: this.ball.x, y: this.ball.y, life: 0.26, max: 0.26 });
      if (t.length > 20) t.shift();
    }
  };

  Game.prototype.spawnPopups = function (dt) {
    const lvl = this.level;
    if (!lvl || !lvl.popupEvery) return;
    if (!lvl.boss && this.bricks.length <= 2) return;
    if (this.popups.length >= lvl.popupMax) return;

    this.popupTimer -= dt;
    if (this.popupTimer > 0) return;
    this.popupTimer = lvl.popupEvery * U.rand(0.8, 1.2);
    this.spawnPopup();
  };

  Game.prototype.spawnPopup = function (force) {
    const lvl = this.level;
    if (!lvl || !lvl.popupEvery) return;
    if (this.popups.length >= (lvl.popupMax || C.MAX_POPUPS)) return;
    if (!force && Math.random() < 0.25) return;

    const kind = Math.random() < 0.28 ? 'news' : 'ad';
    const w = kind === 'news' ? 256 : 206;
    const h = kind === 'news' ? 146 : 122;
    let x = 0;
    let y = 0;
    let ok = false;

    for (let attempt = 0; attempt < 8 && !ok; attempt++) {
      x = U.rand(30, C.W - 30 - w);
      y = U.rand(108, 352);
      ok = !this.popups.some(function (p) {
        return x < p.x + p.w + 16 && x + w + 16 > p.x && y < p.y + p.h + 16 && y + h + 16 > p.y;
      });
    }
    if (!ok) return;

    const texts = kind === 'news' ? [
      'Recevez 12 e-mails par jour. Pour toujours.',
      'Ne manquez plus jamais rien. Jamais.',
      'Votre adresse e-mail contre notre silence.'
    ] : [
      'Vous êtes le 1 000 000e visiteur !',
      'Un seul cookie vous manque. Un seul.',
      'Cliquez ici pour ne rien gagner.',
      'Votre antivirus est peut-être triste.',
      'Félicitations, vous avez gagné un clic.'
    ];

    this.popups.push({
      id: ++this.popupSeq,
      kind: kind,
      x: x,
      base: x,
      y: y,
      w: w,
      h: h,
      phase: U.rand(0, TAU),
      age: 0,
      closing: 0,
      drop: 0,
      title: kind === 'news' ? 'NEWSLETTER' : this.popupTitle(),
      text: U.choice(texts),
      cta: kind === 'news' ? 'S\'ABONNER' : 'GAGNER 3 €'
    });

    PB.Audio.popup();
    if (this.hooks.onToast) this.hooks.onToast('POP-UP INTRUSIF · TIREZ SUR LE X', 'pub');
  };

  Game.prototype.popupTitle = function () {
    return U.choice(['PUBLICITÉ', 'ANNONCE', 'SPONSORISÉ', 'CONTENU PARTENAIRE']);
  };

  Game.prototype.popupX = function (p) {
    return {
      x: p.x + p.w - 19 + Math.sin(p.age * 2.3 + p.phase) * 6,
      y: p.y + 17 + Math.cos(p.age * 2.0 + p.phase) * 4
    };
  };

  Game.prototype.updatePopups = function (dt) {
    for (let i = this.popups.length - 1; i >= 0; i--) {
      const p = this.popups[i];
      p.age += dt;
      p.x = p.base + Math.sin(p.age * 1.1 + p.phase) * 30;
      p.x = U.clamp(p.x, 20, C.W - 20 - p.w);
      if (p.closing > 0) {
        p.closing -= dt;
        if (p.closing <= 0) this.popups.splice(i, 1);
      }
    }
  };

  Game.prototype.collidePopups = function () {
    const b = this.ball;
    for (let i = 0; i < this.popups.length; i++) {
      const p = this.popups[i];
      if (p.closing > 0) continue;
      const xp = this.popupX(p);
      const dx = b.x - xp.x;
      const dy = b.y - xp.y;
      if (dx * dx + dy * dy < (b.r + 13) * (b.r + 13)) {
        this.closePopup(p);
        b.vx *= 0.35;
        b.vy = -Math.abs(b.vy) - 60;
        b.y = p.y - b.r - 4;
        return;
      }

      const cx = U.clamp(b.x, p.x, p.x + p.w);
      const cy = U.clamp(b.y, p.y, p.y + p.h);
      const ddx = b.x - cx;
      const ddy = b.y - cy;
      if (ddx * ddx + ddy * ddy > b.r * b.r) continue;

      const ox = (p.w / 2 + b.r) - Math.abs(b.x - (p.x + p.w / 2));
      const oy = (p.h / 2 + b.r) - Math.abs(b.y - (p.y + p.h / 2));
      if (ox < oy) {
        b.vx = b.x < p.x + p.w / 2 ? -Math.abs(b.vx) : Math.abs(b.vx);
        b.x += b.x < p.x + p.w / 2 ? -ox : ox;
      } else {
        b.vy = b.y < p.y + p.h / 2 ? -Math.abs(b.vy) : Math.abs(b.vy);
        b.y += b.y < p.y + p.h / 2 ? -oy : oy;
      }
      PB.Audio.wall();
      return;
    }
  };

  Game.prototype.closePopup = function (p, silent) {
    if (p.closing > 0) return;
    p.closing = 0.26;
    this.metrics.popups++;
    this.score += 120 * this.multiplier();
    this.combo += 1;
    this.comboTimer = 2.4;
    PB.Audio.popupClose();
    PB.FX.burst(p.x + p.w - 19, p.y + 17, '#ff5c7a', 14, { maxSpeed: 220, life: 0.6 });
    PB.FX.text(p.x + p.w / 2, p.y + 10, 'PUB FERMÉE +120', '#ffd166', 14);
    if (!silent && this.hooks.onToast) this.hooks.onToast('PUB FERMÉE · +120', 'good');
    if (Math.random() < 0.3) this.dropPowerup(p.x + p.w / 2, p.y + p.h / 2);
  };

  Game.prototype.autoClosePopups = function (dt) {
    if (this.bricks.length > 0 || this.boss) return;
    if (!this.popups.length) return;
    this.autoCloseTimer -= dt;
    if (this.autoCloseTimer > 0) return;
    this.autoCloseTimer = 0.2;
    const p = this.popups.find(function (pop) { return pop.closing <= 0; });
    if (p) this.closePopup(p, true);
  };

  Game.prototype.dropPowerup = function (x, y) {
    if (this.powerups.length > 4) return;
    const roll = Math.random();
    const type = roll < 0.36 ? 'adblock' : roll < 0.68 ? 'dark' : 'undo';
    this.powerups.push({
      x: U.clamp(x, C.WALL + 24, C.W - C.WALL - 24),
      y: y,
      vy: 120,
      type: type,
      bob: U.rand(0, TAU),
      age: 0
    });
  };

  Game.prototype.updatePowerups = function (dt) {
    const p = this.paddle;
    for (let i = this.powerups.length - 1; i >= 0; i--) {
      const pu = this.powerups[i];
      pu.age += dt;
      pu.y += pu.vy * dt;
      pu.vy = Math.min(230, pu.vy + 40 * dt);
      pu.x += Math.sin(pu.age * 3 + pu.bob) * 24 * dt;

      if (pu.y + 12 >= C.PADDLE_Y && pu.y - 12 <= C.PADDLE_Y + p.h + 4 &&
          Math.abs(pu.x - p.x) < p.w / 2 + 14) {
        this.powerups.splice(i, 1);
        this.applyPowerup(pu);
        continue;
      }
      if (pu.y > C.H + 20) this.powerups.splice(i, 1);
    }
  };

  Game.prototype.applyPowerup = function (pu) {
    if (pu.type === 'adblock') {
      this.clearRow();
    } else if (pu.type === 'dark') {
      this.slowTimer = 9;
      if (this.hooks.onDark) this.hooks.onDark(true);
      if (this.hooks.onToast) this.hooks.onToast('DARK MODE · BALLE RALENTIE 9 s', 'effect');
    } else if (pu.type === 'undo') {
      if (this.lives < C.MAX_LIVES) {
        this.lives += 1;
        if (this.hooks.onToast) this.hooks.onToast('CTRL+Z · ONGLET RESTAURÉ', 'effect');
      } else {
        this.score += 400;
        if (this.hooks.onToast) this.hooks.onToast('CTRL+Z · +400 (rien à annuler)', 'effect');
      }
    }
    PB.Audio.powerup(pu.type);
    PB.FX.text(pu.x, C.PADDLE_Y - 20, pu.type === 'adblock' ? 'ADBLOCK !' : pu.type === 'dark' ? 'DARK MODE' : 'CTRL+Z', '#8ef5c8', 17);
    if (this.hooks.onPowerup) this.hooks.onPowerup(pu.type);
  };

  Game.prototype.clearRow = function () {
    const rows = {};
    this.bricks.forEach(function (b) {
      if (b.type === 'captcha') return;
      if (!rows[b.row]) rows[b.row] = [];
      rows[b.row].push(b);
    });
    let best = null;
    Object.keys(rows).forEach(function (k) {
      if (!best || rows[k].length > best.length) best = rows[k];
    });
    if (!best) return;
    const list = best.slice();
    list.forEach(function (b) {
      this.damageBrick(b, { force: true, power: true });
    }, this);
    this.shake = Math.max(this.shake, 9);
    this.coreFlash = 1;
    PB.Audio.adblock();
    if (this.hooks.onToast) this.hooks.onToast('ADBLOCK · LIGNE SUPPRIMÉE', 'effect');
  };

  Game.prototype.lifeLost = function () {
    this.lives -= 1;
    this.combo = 0;
    this.comboTimer = 0;
    this.shake = 13;
    this.coreFlash = 1;
    this.serving = true;
    this.aimAngle = -Math.PI / 2;
    this.ball.trail.length = 0;
    this.ball.x = this.paddle.x;
    this.ball.y = C.PADDLE_Y - C.BALL_R - 2;
    this.ball.vx = 0;
    this.ball.vy = 0;
    PB.Audio.lifeLost();
    PB.Site.shake();
    PB.FX.burst(this.paddle.x, C.PADDLE_Y, '#ff5c7a', 26, { maxSpeed: 300, life: 0.8 });

    if (this.lives <= 0) {
      this.lives = 0;
      this.state = 'gameover';
      PB.Audio.stopMusic();
      PB.Audio.lose();
      if (this.hooks.onGameOver) this.hooks.onGameOver(this.summary());
    } else {
      if (this.hooks.onLifeLost) this.hooks.onLifeLost(this.lives);
      if (this.hooks.onToast) this.hooks.onToast('ONGLET FERMÉ · ' + this.lives + ' RESTANT' + (this.lives > 1 ? 'S' : ''), 'bad');
    }
  };

  Game.prototype.checkClear = function (dt) {
    if (this.boss) return;
    if (this.bricks.length > 0 || this.popups.length > 0) {
      this.clearTimer = 0;
      return;
    }
    this.clearTimer += dt;
    if (this.clearTimer >= 0.55) this.clearZone();
  };

  Game.prototype.clearZone = function () {
    if (this.state !== 'playing' || this.boss) return;
    this.state = 'clear';
    this.zonesCleared += 1;
    const bonus = this.lives * 150;
    this.score += bonus;
    this.popups.slice().forEach(function (p) { p.closing = 0.01; });
    PB.Audio.clear();
    PB.Audio.stopMusic();
    const next = this.levelIndex + 1;
    const nextLevel = PB.LEVELS[next];
    if (this.hooks.onZoneClear) {
      this.hooks.onZoneClear({
        level: this.level,
        index: this.levelIndex,
        bonus: bonus,
        score: this.score,
        lives: this.lives,
        nextLevel: nextLevel,
        bossNext: next >= PB.LEVELS.length - 1
      });
    }
  };

  Game.prototype.winRun = function () {
    if (this.state !== 'playing') return;
    this.state = 'won';
    const bonus = this.lives * 300;
    this.score += bonus;
    PB.Audio.stopMusic();
    PB.Audio.win();
    if (this.hooks.onWin) this.hooks.onWin(this.summary());
  };

  Game.prototype.summary = function () {
    return {
      score: this.score,
      time: this.time,
      lives: this.lives,
      bricks: this.metrics.bricks,
      popups: this.metrics.popups,
      captchas: this.metrics.captchas,
      zones: this.zonesCleared,
      levelIndex: this.levelIndex
    };
  };

  Game.prototype.resetToMenu = function () {
    this.state = 'menu';
    this.serving = true;
    this.bricks = [];
    this.popups = [];
    this.powerups = [];
    this.boss = null;
    this.ball.trail.length = 0;
    this.lives = C.LIVES;
    this.score = 0;
    this.combo = 0;
    PB.FX.clear();
    PB.Audio.stopMusic();
  };

  PB.Game = Game;
})(window.PB);
