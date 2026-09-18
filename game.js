/* ------------------------------------------------------------------
   منطق بازی + نقاشی صفحه
------------------------------------------------------------------ */
(function () {
  'use strict';

  var R = window.GameRules;
  var T = R.TILES;
  var ICONS = window.ICONS;
  var LEVELS = window.LEVELS;
  var I18N = window.I18N;
  var LANGS = window.I18N_ORDER;
  var LEGAL = window.LEGAL_CONFIG;

  var STORE_KEY = 'princess-castle-progress-v1';

  // ---------- عنصرها ----------
  var el = {
    board: document.getElementById('board'),
    levelbar: document.getElementById('levelbar'),
    statusbar: document.querySelector('.statusbar'),
    toast: document.getElementById('toast'),
    hint: document.getElementById('hint'),
    boatStatus: document.getElementById('boat-status'),
    boatStatusTitle: document.getElementById('boat-status-title'),
    boatStatusText: document.getElementById('boat-status-text'),
    statLevel: document.getElementById('stat-level'),
    statFlowers: document.getElementById('stat-flowers'),
    statKeys: document.getElementById('stat-keys'),
    statMoves: document.getElementById('stat-moves'),
    statPar: document.getElementById('stat-par'),
    ferry: document.getElementById('btn-ferry'),
    ferryIcon: document.querySelector('.ferry-icon'),
    undo: document.getElementById('btn-undo'),
    reset: document.getElementById('btn-reset'),
    sound: document.getElementById('btn-sound'),
    hintBtn: document.getElementById('btn-hint'),
    help: document.getElementById('btn-help'),
    ovWin: document.getElementById('overlay-win'),
    winArt: document.getElementById('win-art'),
    winTitle: document.getElementById('win-title'),
    winStars: document.getElementById('win-stars'),
    winText: document.getElementById('win-text'),
    btnNext: document.getElementById('btn-next'),
    btnAgain: document.getElementById('btn-again'),
    ovStuck: document.getElementById('overlay-stuck'),
    stuckArt: document.getElementById('stuck-art'),
    btnStuckUndo: document.getElementById('btn-stuck-undo'),
    btnStuckReset: document.getElementById('btn-stuck-reset'),
    ovHelp: document.getElementById('overlay-help'),
    legend: document.getElementById('legend'),
    btnHelpClose: document.getElementById('btn-help-close'),
    langBtn: document.getElementById('btn-lang'),
    ovLegal: document.getElementById('overlay-legal'),
    legalTitle: document.getElementById('legal-title'),
    legalUpdated: document.getElementById('legal-updated'),
    legalBody: document.getElementById('legal-body'),
    btnLegalClose: document.getElementById('btn-legal-close'),
    btnDeleteData: document.getElementById('btn-delete-data'),
    creditLink: document.getElementById('credit-link')
  };

  // ---------- وضعیت ----------
  var levelIndex = 0;
  var P = null;          // نقشه‌ی تحلیل‌شده
  var state = null;      // وضعیت فعلی پرنسس
  var par = 0;           // کوتاه‌ترین راه
  var history = [];
  var tiles = [];        // آرایه‌ی دو بعدی از عنصرهای خانه
  var actor = null;
  var busy = false;
  var finished = false;
  var sceneTimers = [];
  var boatWarning = false;
  var boatDeparting = false;
  var moveVersion = 0;
  var pendingWin = null;
  var TIMING = { step: 240, boat: 360, drift: 900, ferry: 1000, pickup: 420 };
  var progress = loadProgress();

  // ---------- زبان ----------
  var FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

  var lang = 'en';
  function L() { return I18N[lang]; }
  function t(key) { return L().ui[key]; }

  // شکل عددها را با زبان هم‌خوان می‌کند
  function num(n) {
    if (L().digits !== 'fa') return String(n);
    return String(n).replace(/\d/g, function (d) { return FA_DIGITS[+d]; });
  }

  function fill(tpl, vars) {
    return String(tpl).replace(/\{(\w+)\}/g, function (_, k) {
      return vars[k] == null ? '' : vars[k];
    });
  }

  // زبان پیش‌فرض انگلیسی است؛ انتخاب کاربر ذخیره و دفعه‌ی بعد همان اجرا می‌شود
  var DEFAULT_LANG = 'en';

  // ---------- کمکی‌ها ----------
  function later(fn, delay) {
    var timer = setTimeout(function () {
      var index = sceneTimers.indexOf(timer);
      if (index >= 0) sceneTimers.splice(index, 1);
      fn();
    }, delay);
    sceneTimers.push(timer);
    return timer;
  }

  function motionTime(duration) {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : duration;
  }

  function clearNotice() {
    clearTimeout(noticeToast._t);
    el.toast.classList.remove('show');
    el.toast.textContent = '';
  }

  function cancelScene() {
    sceneTimers.forEach(clearTimeout);
    sceneTimers = [];
    moveVersion++;
    clearHint();
    clearNotice();
    busy = false;
    tracking = false;
    boatWarning = false;
    boatDeparting = false;
    pendingWin = null;
    Array.prototype.forEach.call(document.querySelectorAll('.confetti'), function (box) { box.remove(); });
    el.board.classList.remove('shake');
    el.board.setAttribute('aria-busy', 'false');
  }

  function hasOverlay() {
    return !el.ovHelp.hidden || !el.ovWin.hidden || !el.ovStuck.hidden || !el.ovLegal.hidden;
  }

  function resumeWin() {
    if (!pendingWin || hasOverlay()) return;
    var show = pendingWin;
    pendingWin = null;
    show();
  }

  function loadProgress() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORE_KEY));
      if (raw && Array.isArray(raw.stars)) {
        if (!I18N[raw.lang]) raw.lang = DEFAULT_LANG;
        return raw;
      }
    } catch (e) { /* اهمیتی ندارد */ }
    return { stars: [], sound: true, sawHelp: false, lang: DEFAULT_LANG };
  }
  function saveProgress() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch (e) { /* اهمیتی ندارد */ }
  }
  function unlockedCount() {
    var n = 1;
    for (var i = 0; i < LEVELS.length; i++) {
      if (progress.stars[i] > 0) n = Math.max(n, i + 2);
    }
    return Math.min(n, LEVELS.length);
  }

  // ---------- صدا ----------
  var actx = null;
  function audio() {
    if (!progress.sound) return null;
    if (!actx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      actx = new AC();
    }
    if (actx.state === 'suspended') actx.resume();
    return actx;
  }
  function tone(freq, dur, type, delay, vol) {
    var ac = audio();
    if (!ac) return;
    var t0 = ac.currentTime + (delay || 0);
    var osc = ac.createOscillator();
    var g = ac.createGain();
    osc.type = type || 'triangle';
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol == null ? 0.16 : vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }
  var SFX = {
    step:  function () { tone(480, 0.09, 'triangle', 0, 0.09); },
    bump:  function () { tone(150, 0.16, 'sawtooth', 0, 0.07); },
    pick:  function () { tone(880, 0.12); tone(1180, 0.16, 'triangle', 0.09); },
    key:   function () { tone(1046, 0.1); tone(1318, 0.14, 'triangle', 0.08); },
    gate:  function () { tone(300, 0.2, 'square', 0, 0.09); tone(520, 0.2, 'triangle', 0.14, 0.1); },
    swim:  function () { tone(420, 0.3, 'sine', 0, 0.11); tone(620, 0.35, 'sine', 0.18, 0.1); },
    win:   function () {
      [523, 659, 784, 1046].forEach(function (f, i) { tone(f, 0.3, 'triangle', i * 0.13, 0.15); });
    },
    stuck: function () { tone(330, 0.2, 'sine', 0, 0.09); tone(220, 0.3, 'sine', 0.16, 0.08); },
    hint:  function () { tone(760, 0.1, 'sine', 0, 0.07); }
  };

  // نشانه‌ی کوچک هر پیام (همه SVG دست‌ساز، نه شکلک سیستم)
  var TOAST_ICONS = {
    'block-edge': 'leaf',
    'block-tree': 'tree',
    'block-sea': 'wave',
    'block-gone': 'drop',
    'block-locked': 'gate',
    'block-flowers': 'flower',
    'toast-key': 'key',
    'toast-gate': 'gateOpen',
    'toast-dolphin': 'dolphin',
    'done': 'check'
  };

  // پیام روی صفحه، بدون خواندن با صدا
  function noticeToast(msg, ms, key) {
    var icon = ICONS[TOAST_ICONS[key]];
    el.toast.innerHTML = (icon ? '<span class="toast-ic">' + icon + '</span>' : '') +
      '<span></span>';
    el.toast.lastChild.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(noticeToast._t);
    noticeToast._t = setTimeout(function () {
      el.toast.classList.remove('show');
    }, ms || 1700);
  }

  // پیام روی صفحه + خواندن آن با صدا
  function toast(msg, key) {
    noticeToast(msg, 1700, key);
  }

  // ---------- ساخت مرحله ----------
  function loadLevel(i) {
    cancelScene();
    levelIndex = i;
    P = R.parse(LEVELS[i]);
    par = R.solve(P);
    state = R.initialState(P);
    history = [];
    finished = false;
    busy = false;

    var meta = L().levels[i];
    el.hint.textContent = meta.name + ' — ' + meta.hint;
    el.board.setAttribute('aria-label', t('gameBoard') + ' — ' + meta.name);
    el.board.setAttribute('aria-describedby', 'level-hint' + (P.boats.length ? ' boat-status' : ''));
    buildBoard();
    renderLevelBar();
    update();
    el.board.focus({ preventScroll: true });

    // راهنمای مرحله را بلند بخوان (مرورگرها پیش از اولین لمس اجازه نمی‌دهند)
  }

  // بزرگ‌ترین اندازه‌ی خانه که هم در پنل و هم در ارتفاع صفحه جا شود
  function tileSize() {
    var wrapW = el.board.parentElement.clientWidth || 360;
    var byWidth = Math.floor((wrapW - 28) / P.cols);
    var byHeight = Math.floor((window.innerHeight * 0.5) / P.rows);
    var maxTile = window.innerWidth >= 720 ? 82
      : window.innerWidth >= 520 ? 62 : 46;
    return Math.max(18, Math.min(maxTile, byWidth, byHeight));
  }

  var gridEl = null;

  function buildBoard() {
    el.board.innerHTML = '';
    el.board.style.setProperty('--tile', tileSize() + 'px');
    el.board.style.setProperty('--step-duration', TIMING.step + 'ms');
    el.board.style.setProperty('--boat-duration', TIMING.boat + 'ms');
    el.board.style.setProperty('--drift-duration', TIMING.drift + 'ms');
    el.board.style.setProperty('--ferry-duration', TIMING.ferry + 'ms');

    gridEl = document.createElement('div');
    gridEl.className = 'grid';
    gridEl.style.gridTemplateColumns = 'repeat(' + P.cols + ', var(--tile))';
    el.board.appendChild(gridEl);
    tiles = [];

    for (var r = 0; r < P.rows; r++) {
      tiles[r] = [];
      for (var c = 0; c < P.cols; c++) {
        var t = document.createElement('div');
        t.className = 'tile';
        var art = document.createElement('div');
        art.className = 'art';
        t.appendChild(art);
        // چند گل ریز تزئینی روی چمن
        if (P.grid[r][c] === T.GRASS && (r * 7 + c * 3) % 5 === 0) {
          var b = document.createElement('i');
          b.className = 'blade ' + ((r + c) % 2 ? 'b1' : 'b2');
          t.appendChild(b);
        }
        gridEl.appendChild(t);
        tiles[r][c] = { root: t, art: art, key: null, base: null };
        paintTile(r, c, false);
      }
    }

    // دلفین‌های شناکننده در دریا
    P.ferries.forEach(function (pair) {
      var midR = (pair[0][0] + pair[1][0]) / 2;
      var midC = (pair[0][1] + pair[1][1]) / 2;
      var d = document.createElement('div');
      d.className = 'swimmer';
      d.innerHTML = ICONS.dolphin;
      d.style.left = 'calc(var(--tile) * ' + (midC + 0.5) + ' - var(--tile) * 0.75)';
      d.style.top = 'calc(var(--tile) * ' + (midR + 0.5) + ' - var(--tile) * 0.75)';
      gridEl.appendChild(d);
    });

    // پرنسس
    actor = document.createElement('div');
    actor.className = 'actor';
    actor.innerHTML = ICONS.princess;
    gridEl.appendChild(actor);
    placeActor(false);
  }

  function iconKeyFor(r, c) {
    var t = P.grid[r][c];
    switch (t) {
      case T.TREE: return 'tree';
      case T.SEA: return null;
      case T.BOAT: return isGone(r, c) ? null : 'boat';
      case T.KEY: return isPicked(r, c) ? null : 'key';
      case T.FLOWER: return isPicked(r, c) ? null : 'flower';
      case T.GATE: return isOpened(r, c) ? 'gateOpen' : 'gate';
      case T.DOCK: return 'dock';
      case T.CASTLE: return 'castle';
      default: return null;
    }
  }

  function baseFor(r, c) {
    var t = P.grid[r][c];
    // قایق روی آب است، پس زمینه‌اش همیشه دریاست
    if (t === T.SEA || t === T.BOAT) return 'sea';
    return 'grass';
  }

  function isGone(r, c) {
    var i = R.indexOfPos(P.boats, r, c);
    return i >= 0 && !!(state.gone & (1 << i));
  }
  function isPicked(r, c) {
    var i = R.indexOfPos(P.pickups, r, c);
    return i >= 0 && !!(state.picked & (1 << i));
  }
  function isOpened(r, c) {
    var i = R.indexOfPos(P.gates, r, c);
    return i >= 0 && !!(state.opened & (1 << i));
  }

  function paintTile(r, c, animate, departureDelay) {
    var cell = tiles[r][c];
    var wantKey = iconKeyFor(r, c);
    var wantBase = baseFor(r, c);

    if (cell.base !== wantBase) {
      var cls = 'tile tile-' + wantBase + ((r + c) % 2 ? ' alt' : '');
      if (wantKey) cls += ' tile-' + wantKey.toLowerCase();
      cell.root.className = cls;
      cell.base = wantBase;
      cell.classKey = wantKey;
    } else if (cell.classKey !== wantKey) {
      var cls2 = 'tile tile-' + wantBase + ((r + c) % 2 ? ' alt' : '');
      if (wantKey) cls2 += ' tile-' + wantKey.toLowerCase();
      cell.root.className = cls2;
      cell.classKey = wantKey;
    }

    if (animate && cell.key === wantKey) return;

    clearTimeout(cell.timer);
    cell.art.classList.remove('drift', 'taken', 'pop');

    var leaving = cell.key;
    cell.key = wantKey;

    if (animate && leaving && !wantKey) {
      var art = cell.art;
      if (leaving === 'boat') {
        // قایق تا رسیدن پرنسس به ساحل منتظر می‌ماند.
        cell.timer = later(function () {
          art.classList.add('drift');
          cell.timer = later(function () {
            art.classList.remove('drift');
            art.innerHTML = '';
          }, motionTime(TIMING.drift));
        }, departureDelay || 0);
      } else {
        art.classList.add('taken');
        cell.timer = later(function () {
          art.classList.remove('taken');
          art.innerHTML = '';
        }, motionTime(TIMING.pickup));
      }
      return;
    }

    cell.art.innerHTML = wantKey ? ICONS[wantKey] : '';
    if (animate && wantKey) {
      cell.art.classList.add('pop');
      cell.timer = later(function () { cell.art.classList.remove('pop'); }, motionTime(320));
    }
  }

  function repaintAll(animate, departureDelay) {
    for (var r = 0; r < P.rows; r++) {
      for (var c = 0; c < P.cols; c++) paintTile(r, c, animate, departureDelay);
    }
  }

  function placeActor(animate) {
    if (!animate) actor.style.transition = 'none';
    actor.style.transform = 'translate(calc(var(--tile) * ' + state.c + '), calc(var(--tile) * ' + state.r + '))';
    if (!animate) {
      void actor.offsetWidth;
      actor.style.transition = '';
    }
  }

  // ---------- به‌روزرسانی نمایش ----------
  function update() {
    var flowersTotal = P.flowers.length;
    var got = 0;
    P.pickups.forEach(function (p, i) {
      if (p.type === T.FLOWER && (state.picked & (1 << i))) got++;
    });

    el.statLevel.textContent = num(levelIndex + 1);
    el.statFlowers.textContent = num(got) + ' / ' + num(flowersTotal);
    el.statKeys.textContent = num(R.keysHeld(P, state));
    el.statMoves.textContent = num(state.moves);
    el.statPar.textContent = num(par == null ? 0 : par);
    paintGoals();

    var canFerry = !!R.ferryTarget(P, state) && !finished;
    el.ferry.hidden = !canFerry;
    if (canFerry && !el.ferryIcon.innerHTML) el.ferryIcon.innerHTML = ICONS.dolphin;

    el.undo.disabled = history.length === 0 || finished;
    el.board.setAttribute('aria-busy', String(busy));
    el.ferry.disabled = busy || finished;
    el.hintBtn.disabled = busy || finished;
    Array.prototype.forEach.call(document.querySelectorAll('.pad-btn'), function (button) {
      button.setAttribute('aria-disabled', String(busy || finished));
    });
    paintBoatStatus();
  }

  function paintBoatStatus() {
    el.boatStatus.hidden = !P.boats.length;
    if (!P.boats.length) return;
    var mode = boatWarning ? 'Warning' : boatDeparting ? (busy ? 'Crossing' : 'Departing')
      : P.grid[state.r][state.c] === T.BOAT ? 'Aboard' : 'Rule';
    el.boatStatus.classList.toggle('is-warning', boatWarning);
    var title = t('boat' + mode + 'Title');
    var text = t('boat' + mode + 'Text');
    if (el.boatStatusTitle.textContent !== title) el.boatStatusTitle.textContent = title;
    if (el.boatStatusText.textContent !== text) el.boatStatusText.textContent = text;
    tiles.forEach(function (row, r) {
      row.forEach(function (cell, c) {
        cell.root.classList.toggle('boat-aboard', P.grid[r][c] === T.BOAT && r === state.r && c === state.c);
      });
    });
  }

  // ---------- حرکت ----------
  var DIRS = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] };

  function move(dir) {
    if (busy || finished || hasOverlay()) return;
    var d = DIRS[dir];
    if (!d) return;
    clearHint();

    var nr = state.r + d[0], nc = state.c + d[1];
    var why = R.blockReason(P, state, nr, nc);
    if (why) {
      boatWarning = false;
      paintBoatStatus();
      toast(L().ui.blocked[why] || L().ui.blocked.tree, 'block-' + why);
      SFX.bump();
      el.board.classList.remove('shake');
      void el.board.offsetWidth;
      el.board.classList.add('shake');
      return;
    }

    var prev = state;
    var next = R.step(P, state, d[0], d[1]);
    if (!next) return;
    // پیش از مصرف یک مسیر، مطمئن شو هنوز راهی تا پایان بازی باقی می‌ماند.
    if ((next.gone !== prev.gone || next.opened !== prev.opened) && R.solve(P, next) === null) {
      clearNotice();
      boatWarning = next.gone !== prev.gone;
      paintBoatStatus();
      if (!boatWarning) noticeToast(t('routeWarning'), 4000);
      showHint(true);
      return;
    }
    clearNotice();
    boatWarning = false;
    history.push(prev);
    state = next;

    var landed = P.grid[nr][nc];
    var pickedNew = next.picked !== prev.picked;
    if (landed === T.FLOWER && pickedNew) SFX.pick();
    else if (landed === T.KEY && pickedNew) SFX.key();
    else if (landed === T.GATE && !(prev.opened & (1 << R.indexOfPos(P.gates, nr, nc)))) SFX.gate();
    else SFX.step();

    if (landed === T.KEY && pickedNew) toast(t('toastKey'), 'toast-key');
    if (landed === T.GATE && !(prev.opened & (1 << R.indexOfPos(P.gates, nr, nc)))) toast(t('toastGate'), 'toast-gate');

    actor.classList.remove('hop');
    void actor.offsetWidth;
    actor.classList.add('hop');

    afterMove(prev);
  }

  function doFerry() {
    if (busy || finished || hasOverlay()) return;
    var next = R.ferry(P, state);
    if (!next) return;
    var prev = state;
    clearHint();
    clearNotice();
    boatWarning = false;
    history.push(prev);
    state = next;

    SFX.swim();
    toast(t('toastDolphin'), 'toast-dolphin');
    actor.classList.add('swim');
    afterMove(prev, true);
  }

  function afterMove(prev, isSwim) {
    var version = ++moveVersion;
    var touchesBoat = P.grid[prev.r][prev.c] === T.BOAT || P.grid[state.r][state.c] === T.BOAT;
    var duration = motionTime(isSwim ? TIMING.ferry : touchesBoat ? TIMING.boat : TIMING.step);
    var departs = state.gone !== prev.gone;
    busy = true;
    boatDeparting = departs;
    actor.classList.toggle('boat-step', touchesBoat);
    placeActor(true);
    repaintAll(true, duration);
    update();
    later(function () {
      actor.classList.remove('hop', 'swim', 'boat-step');
      busy = false;
      update();
      if (R.isWin(P, state)) win();
      else checkStuck();
    }, duration);
    if (departs) later(function () {
      if (version !== moveVersion) return;
      boatDeparting = false;
      paintBoatStatus();
    }, duration + motionTime(TIMING.drift));
  }

  function checkStuck() {
    if (finished || hasOverlay()) return;
    if (R.solve(P, state) === null) {
      SFX.stuck();
      el.stuckArt.innerHTML = '<span class="small">' + ICONS.hint + '</span>';
      el.ovStuck.hidden = false;
      el.btnStuckUndo.focus();
    }
  }

  // ---------- برد ----------
  function win() {
    finished = true;
    update();
    actor.classList.add('arrived');
    el.ferry.hidden = true;

    var stars = state.moves <= par ? 3 : (state.moves <= par + 5 ? 2 : 1);
    if (!(progress.stars[levelIndex] >= stars)) {
      progress.stars[levelIndex] = stars;
      saveProgress();
    }
    renderLevelBar();

    var isLast = levelIndex === LEVELS.length - 1;
    later(function () {
      el.winArt.innerHTML = ICONS.princess + '<span class="small">' + ICONS.heart + '</span>' + ICONS.castle;
      el.winTitle.textContent = isLast ? t('winTitleLast') : t('winTitle');
      el.winStars.innerHTML = '';
      for (var i = 0; i < 3; i++) {
        var s = document.createElement('span');
        s.className = i < stars ? 'lit' : '';
        s.innerHTML = i < stars ? ICONS.star : ICONS.starEmpty;
        el.winStars.appendChild(s);
      }
      var vars = { n: num(state.moves), par: num(par) };
      var txt = fill(stars === 3 ? t('winPerfect') : t('winNormal'), vars);
      if (isLast) txt += t('winLastExtra');
      el.winText.textContent = txt;
      el.btnNext.textContent = isLast ? t('nextLast') : t('next');
      var show = function () {
        SFX.win();
        hearts();
        el.ovWin.hidden = false;
        el.btnNext.focus();
      };
      if (hasOverlay()) pendingWin = show;
      else show();
    }, 850);
  }

  function hearts() {
    var box = document.createElement('div');
    box.className = 'confetti';
    for (var i = 0; i < 18; i++) {
      var s = document.createElement('span');
      s.innerHTML = i % 3 === 0 ? ICONS.star : ICONS.heart;
      s.style.left = (Math.random() * 96) + '%';
      s.style.animationDuration = (1.8 + Math.random() * 1.6) + 's';
      s.style.animationDelay = (Math.random() * 0.7) + 's';
      s.style.width = (14 + Math.random() * 16) + 'px';
      box.appendChild(s);
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 4200);
  }

  // ---------- برگشت و شروع دوباره ----------
  function undo() {
    if (!history.length || finished || !el.ovHelp.hidden || !el.ovLegal.hidden) return;
    cancelScene();
    state = history.pop();
    finished = false;
    actor.classList.remove('arrived', 'swim', 'hop', 'boat-step');
    placeActor(false);
    repaintAll(false);
    update();
    el.ovStuck.hidden = true;
    el.board.focus({ preventScroll: true });
    SFX.step();
  }

  function resetLevel() {
    el.ovStuck.hidden = true;
    el.ovWin.hidden = true;
    actor && actor.classList.remove('arrived', 'swim');
    loadLevel(levelIndex);
  }

  // ---------- نوار مرحله‌ها ----------
  function renderLevelBar() {
    el.levelbar.innerHTML = '';
    var open = unlockedCount();
    LEVELS.forEach(function (lv, i) {
      var b = document.createElement('button');
      var locked = i + 1 > open;
      b.className = 'lvl' + (i === levelIndex ? ' current' : '') + (locked ? ' locked' : '');
      b.title = L().levels[i].name;
      var stars = progress.stars[i] || 0;
      var levelLabel = fill(t('levelLabel'), { n: num(i + 1), name: L().levels[i].name });
      var starsLabel = fill(t(stars === 1 ? 'levelStar' : 'levelStars'), { n: num(stars) });
      b.setAttribute('aria-label', levelLabel + ', ' + starsLabel + (locked ? ', ' + t('levelLocked') : ''));
      if (i === levelIndex) b.setAttribute('aria-current', 'step');
      b.disabled = locked;
      var starsHtml = '';
      for (var k = 0; k < 3; k++) starsHtml += (k < stars ? ICONS.star : ICONS.starEmpty);
      b.innerHTML = '<span class="lvl-num">' + num(i + 1) +
        (locked ? '<span class="lvl-lock">' + ICONS.lock + '</span>' : '') +
        '</span><span class="lvl-stars">' + starsHtml + '</span>';
      if (!locked) {
        b.addEventListener('click', function () {
          el.ovWin.hidden = true;
          el.ovStuck.hidden = true;
          actor && actor.classList.remove('arrived');
          loadLevel(i);
        });
      }
      el.levelbar.appendChild(b);
    });
  }

  // ---------- راهنما ----------
  // ترتیب آیکون‌ها با ترتیب متن‌های legend در i18n یکی است
  var LEGEND_ICONS = [
    ['princess', false], ['flower', false], ['castle', false], ['tree', false],
    ['boat', true], ['dolphin', true], ['key', false], ['gate', false]
  ];

  function buildLegend() {
    el.legend.innerHTML = LEGEND_ICONS.map(function (row, i) {
      return '<li data-legend="' + i + '"><span class="lg-ic' + (row[1] ? ' water' : '') + '">' +
        ICONS[row[0]] + '</span><span>' + L().ui.legend[i] + '</span></li>';
    }).join('');
  }

  /* ---------- راهنمای تصویری ----------
     کودکی که خواندن نمی‌داند باید *ببیند* چه کار کند:
     ۱) هدف فعلی همیشه آرام نبض می‌زند (گل‌ها، بعد قصر؛ کلید پیش از دروازه)
     ۲) دکمه‌ی راهنما، چند خانه‌ی بعدیِ کوتاه‌ترین راه را پشت سر هم چشمک می‌زند */

  // هدف فعلی چیست؟ خانه‌هایی که باید نبض بزنند
  function goalTiles() {
    if (!P || !state) return [];
    var out = [];

    // pickups آرایه‌ای از { pos: [r, c], type } است
    // هنوز گلی مانده؟ همان‌ها هدف‌اند
    P.pickups.forEach(function (item, i) {
      if (item.type === T.FLOWER && !(state.picked & (1 << i))) out.push(item.pos);
    });
    if (out.length) return out;

    // همه‌ی گل‌ها جمع شده: اگر دروازه‌ی بسته سر راه است، اول کلید
    var needKey = P.gates.some(function (g, i) { return !(state.opened & (1 << i)); });
    if (needKey && R.keysHeld(P, state) === 0) {
      P.pickups.forEach(function (item, i) {
        if (item.type === T.KEY && !(state.picked & (1 << i))) out.push(item.pos);
      });
      if (out.length) return out;
    }
    return [P.castle];
  }

  function paintGoals() {
    if (!tiles.length) return;
    for (var r = 0; r < P.rows; r++) {
      for (var c = 0; c < P.cols; c++) tiles[r][c].root.classList.remove('goal');
    }
    if (finished) return;
    goalTiles().forEach(function (pos) {
      var cell = tiles[pos[0]] && tiles[pos[0]][pos[1]];
      if (cell) cell.root.classList.add('goal');
    });
  }

  // چشمک‌زدن مسیر: خانه‌ها یکی‌یکی روشن می‌شوند و دکمه‌ی جهت هم برق می‌زند
  var hintTimers = [];
  function clearHint() {
    hintTimers.forEach(clearTimeout);
    hintTimers = [];
    Array.prototype.forEach.call(document.querySelectorAll('.tile.hint-step'),
      function (n) { n.classList.remove('hint-step'); });
    Array.prototype.forEach.call(document.querySelectorAll('.pad-btn.hint-key'),
      function (n) { n.classList.remove('hint-key'); });
    el.ferry.classList.remove('hint-key');
    Array.prototype.forEach.call(document.querySelectorAll('.route-next'),
      function (node) { node.classList.remove('route-next'); });
  }

  function showHint(keepNext) {
    if (busy || finished || !P || hasOverlay()) return;
    clearHint();

    var steps = R.firstSteps(P, state, 3);
    if (!steps.length) { SFX.bump(); return; }

    if (keepNext === true || boatWarning) {
      var first = steps[0];
      tiles[first.r][first.c].root.classList.add('route-next');
      var firstButton = first.dir === 'ferry' ? el.ferry
        : document.querySelector('.pad-btn[data-dir="' + first.dir + '"]');
      if (firstButton) firstButton.classList.add('route-next');
    }

    steps.forEach(function (st, i) {
      hintTimers.push(setTimeout(function () {
        SFX.hint();
        var cell = tiles[st.r] && tiles[st.r][st.c];
        if (cell) {
          cell.root.classList.add('hint-step');
          hintTimers.push(setTimeout(function () {
            cell.root.classList.remove('hint-step');
          }, 700));
        }
        // دکمه‌ای که باید فشار داده شود هم برق بزند
        var btn = st.dir === 'ferry'
          ? el.ferry
          : document.querySelector('.pad-btn[data-dir="' + st.dir + '"]');
        if (btn) {
          btn.classList.add('hint-key');
          hintTimers.push(setTimeout(function () {
            btn.classList.remove('hint-key');
          }, 700));
        }
      }, i * 520));
    });
  }

  function soundIcon() {
    el.sound.innerHTML = progress.sound ? ICONS.soundOn : ICONS.soundOff;
    el.hintBtn.innerHTML = ICONS.hint;
  }

  // ---------- متن‌های حقوقی ----------
  // تاریخ و ایمیل را در متن راست‌به‌چپ جدا نگه می‌دارد تا وارونه نشود
  function ltr(s) { return '⁦' + s + '⁩'; }

  function openLegal(which) {
    var doc = L().legal[which];
    el.legalTitle.textContent = doc.title;
    el.legalUpdated.textContent = fill(t('updatedLabel'), { date: ltr(LEGAL.updated) });
    el.legalBody.innerHTML = doc.body.map(function (sec) {
      var text = fill(sec[1], {
        email: ltr(LEGAL.contactEmail),
        owner: LEGAL.owner,
        hostPrivacyUrl: ltr(LEGAL.hostPrivacyUrl)
      });
      return '<h3>' + esc(sec[0]) + '</h3><p>' + esc(text) + '</p>';
    }).join('');
    el.btnDeleteData.hidden = which !== 'privacy';
    el.ovLegal.hidden = false;
    el.legalBody.scrollTop = 0;
    el.btnLegalClose.focus();
  }

  function esc(s) {
    return String(s).replace(/[&<>]/g, function (ch) {
      return ch === '&' ? '&amp;' : ch === '<' ? '&lt;' : '&gt;';
    });
  }

  function deleteSavedData() {
    try { localStorage.removeItem(STORE_KEY); } catch (e) { /* اهمیتی ندارد */ }
    progress = { stars: [], sound: progress.sound, sawHelp: true, lang: lang };
    saveProgress();
    renderLevelBar();
    toast(t('deleteDone'), 'done');
    el.ovLegal.hidden = true;
    loadLevel(0);
  }

  // ---------- اعمال زبان ----------
  function setMeta(attr, key, value) {
    var node = document.querySelector('meta[' + attr + '="' + key + '"]');
    if (node) node.setAttribute('content', value);
  }

  // زبان از نشانی صفحه (?lang=fa) — تا لینک هر زبان قابل اشتراک و ایندکس باشد
  function urlLang() {
    var m = location.search.match(/[?&]lang=([a-z]{2})/i);
    return m && I18N[m[1].toLowerCase()] ? m[1].toLowerCase() : null;
  }

  function applyLang(code, rebuild) {
    lang = I18N[code] ? code : DEFAULT_LANG;
    var cfg = L();

    document.documentElement.lang = lang;
    document.documentElement.dir = cfg.dir;

    // عنوان و توضیح صفحه هم با زبان هم‌خوان شوند (برای موتور جست‌وجو و اشتراک‌گذاری)
    document.title = cfg.ui.metaTitle;
    setMeta('name', 'description', cfg.ui.metaDescription);
    setMeta('property', 'og:title', cfg.ui.metaTitle);
    setMeta('property', 'og:description', cfg.ui.metaDescription);
    setMeta('property', 'og:locale', lang === 'fa' ? 'fa_IR' : 'en_US');
    setMeta('name', 'twitter:title', cfg.ui.metaTitle);
    setMeta('name', 'twitter:description', cfg.ui.metaDescription);

    el.levelbar.setAttribute('aria-label', cfg.ui.levelsNav);
    el.statusbar.setAttribute('aria-label', cfg.ui.statusLabel);
    var boardMeta = cfg.levels[levelIndex] || cfg.levels[0];
    el.board.setAttribute('aria-label', cfg.ui.gameBoard + ' — ' + boardMeta.name);
    Array.prototype.forEach.call(document.querySelectorAll('.pad-btn[data-dir]'), function (node) {
      node.setAttribute('aria-label', cfg.ui.directions[node.getAttribute('data-dir')]);
    });

    // همه‌ی متن‌های ثابت
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (node) {
      var val = cfg.ui[node.getAttribute('data-i18n')];
      if (val != null) node.textContent = val;
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-title]'), function (node) {
      var val = cfg.ui[node.getAttribute('data-i18n-title')];
      if (val != null) { node.title = val; node.setAttribute('aria-label', val); }
    });

    // علامت پرسش هم با خط زبان هم‌خوان شود
    el.help.textContent = cfg.script === 'arabic' ? '؟' : '?';

    // نام طراح و پیوند وب‌سایت
    el.creditLink.textContent = cfg.ui.creditName;
    el.creditLink.href = LEGAL.designerUrl;

    // دکمه، زبان بعدی را نشان می‌دهد (با دو زبان، تعویض ساده‌تر از فهرست است)
    var other = I18N[nextLang()];
    el.langBtn.textContent = other.short;
    el.langBtn.title = other.label;
    el.langBtn.setAttribute('aria-label', other.label);

    buildLegend();
    soundIcon();

    progress.lang = lang;
    saveProgress();

    if (rebuild) {
      renderLevelBar();
      var meta = cfg.levels[levelIndex];
      el.hint.textContent = meta.name + ' — ' + meta.hint;
      el.board.setAttribute('aria-label', cfg.ui.gameBoard + ' — ' + meta.name);
      update();
    }
  }

  // زبان بعدی در چرخه‌ی زبان‌ها
  function nextLang() {
    var i = LANGS.indexOf(lang);
    return LANGS[(i + 1) % LANGS.length];
  }

  function buildLangSelect() {
    el.langBtn.addEventListener('click', function () {
      applyLang(nextLang(), true);
      // نشانی صفحه با زبان هم‌خوان شود (بدون بارگذاری دوباره)
      var url = lang === DEFAULT_LANG
        ? location.pathname
        : location.pathname + '?lang=' + lang;
      // نکته: متغیر history این ماژول تاریخچه‌ی حرکت‌هاست، پس باید window.history را صریح صدا زد
      try { window.history.replaceState(null, '', url); } catch (e) { /* اهمیتی ندارد */ }
    });
  }

  // ---------- رویدادها ----------
  Array.prototype.forEach.call(document.querySelectorAll('.pad-btn'), function (b) {
    b.addEventListener('click', function () { move(b.dataset.dir); });
  });

  el.ferry.addEventListener('click', doFerry);
  el.undo.addEventListener('click', undo);
  el.reset.addEventListener('click', resetLevel);
  el.btnStuckUndo.addEventListener('click', undo);
  el.btnStuckReset.addEventListener('click', resetLevel);
  el.btnAgain.addEventListener('click', resetLevel);

  el.btnNext.addEventListener('click', function () {
    el.ovWin.hidden = true;
    actor.classList.remove('arrived');
    var next = levelIndex + 1;
    loadLevel(next < LEVELS.length ? next : 0);
  });

  el.help.addEventListener('click', function () {
    el.ovHelp.hidden = false;
    el.btnHelpClose.focus();
  });

  Array.prototype.forEach.call(document.querySelectorAll('[data-legal]'), function (b) {
    b.addEventListener('click', function () { openLegal(b.getAttribute('data-legal')); });
  });
  el.btnLegalClose.addEventListener('click', function () {
    el.ovLegal.hidden = true;
    el.board.focus({ preventScroll: true });
    resumeWin();
  });
  el.btnDeleteData.addEventListener('click', deleteSavedData);
  el.btnHelpClose.addEventListener('click', function () {
    el.ovHelp.hidden = true;
    progress.sawHelp = true;
    saveProgress();
    audio(); // اجازه‌ی پخش صدا با اولین لمس
    el.board.focus({ preventScroll: true });
    resumeWin();
  });

  el.sound.addEventListener('click', function () {
    progress.sound = !progress.sound;
    saveProgress();
    soundIcon();
    if (progress.sound) SFX.pick();
  });

  el.hintBtn.addEventListener('click', showHint);

  var KEYS = {
    ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
    w: 'up', s: 'down', a: 'left', d: 'right',
    W: 'up', S: 'down', A: 'left', D: 'right'
  };
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !el.ovLegal.hidden) {
      el.ovLegal.hidden = true;
      el.board.focus({ preventScroll: true });
      resumeWin();
      return;
    }
    if (e.key === 'Escape' && !el.ovHelp.hidden) {
      el.ovHelp.hidden = true;
      el.board.focus({ preventScroll: true });
      resumeWin();
      return;
    }
    if (e.key === 'Escape' && !el.ovStuck.hidden) {
      undo();
      return;
    }
    if (hasOverlay()) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var targetTag = e.target && e.target.tagName;
    if (targetTag === 'INPUT' || targetTag === 'TEXTAREA' || targetTag === 'SELECT' || (e.target && e.target.isContentEditable)) return;
    var dir = KEYS[e.key];
    if (e.repeat) {
      if (dir || e.key === ' ') e.preventDefault();
      return;
    }
    if (dir) { e.preventDefault(); move(dir); return; }
    // Enter و Space روی دکمه باید همان دکمه را فعال کنند.
    if ((e.key === ' ' || e.key === 'Enter') && (targetTag === 'BUTTON' || targetTag === 'A')) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); doFerry(); }
    if (e.key === 'u' || e.key === 'z') undo();
    if (e.key === 'r') resetLevel();
  });

  // کشیدن انگشت روی صفحه
  var sx = 0, sy = 0, tracking = false;
  el.board.addEventListener('pointerdown', function (e) {
    if (busy || finished || hasOverlay() || e.isPrimary === false) return;
    tracking = true; sx = e.clientX; sy = e.clientY;
    if (el.board.setPointerCapture) el.board.setPointerCapture(e.pointerId);
    audio();
  });
  el.board.addEventListener('pointerup', function (e) {
    if (!tracking || e.isPrimary === false) return;
    tracking = false;
    var dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) < 22 && Math.abs(dy) < 22) return;
    move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
  });
  el.board.addEventListener('pointercancel', function () { tracking = false; });
  el.board.addEventListener('lostpointercapture', function () { tracking = false; });

  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (!P) return;
      el.board.style.setProperty('--tile', tileSize() + 'px');
      placeActor(false);
    }, 140);
  });

  // ---------- شروع ----------
  // نشانه‌های تزئینی (به جای شکلک سیستم، آیکون خودمان)
  document.getElementById('title-icon').innerHTML = ICONS.flower;
  document.getElementById('hint-icon').innerHTML = ICONS.bulb;
  document.getElementById('boat-status-icon').innerHTML = ICONS.boat;

  buildLangSelect();
  applyLang(urlLang() || progress.lang, false);
  loadLevel(0);
  if (!progress.sawHelp) {
    el.ovHelp.hidden = false;
    el.btnHelpClose.focus();
  }
})();
