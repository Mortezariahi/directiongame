/* ------------------------------------------------------------------
   موتور قانون‌های بازی + حل‌کننده (بدون هیچ ارتباطی با صفحه)
   هم بازی از آن استفاده می‌کند، هم برای بررسی «قابل حل بودن» مرحله‌ها.
------------------------------------------------------------------ */
(function (root) {
  'use strict';

  var GRASS = '.', TREE = '#', SEA = '~', BOAT = 'B',
      KEY = 'K', GATE = 'G', FLOWER = 'F', START = 'S',
      CASTLE = 'C', DOCK = 'D';

  function parse(level) {
    var grid = level.map.map(function (row) { return row.split(''); });
    var P = {
      grid: grid,
      rows: grid.length,
      cols: grid[0].length,
      start: null,
      castle: null,
      flowers: [],   // موقعیت گل‌ها
      keys: [],      // موقعیت کلیدها
      gates: [],     // موقعیت دروازه‌ها
      boats: [],     // موقعیت قایق‌های پارویی
      ferries: level.ferries || []
    };

    for (var r = 0; r < P.rows; r++) {
      if (grid[r].length !== P.cols) {
        throw new Error('طول سطر ' + r + ' با بقیه یکی نیست (' + level.name + ')');
      }
      for (var c = 0; c < P.cols; c++) {
        var t = grid[r][c];
        if (t === START) P.start = [r, c];
        else if (t === CASTLE) P.castle = [r, c];
        else if (t === FLOWER) P.flowers.push([r, c]);
        else if (t === KEY) P.keys.push([r, c]);
        else if (t === GATE) P.gates.push([r, c]);
        else if (t === BOAT) P.boats.push([r, c]);
      }
    }
    // فهرست چیزهای جمع‌شدنی: اول گل‌ها، بعد کلیدها
    P.pickups = P.flowers.map(function (p) { return { pos: p, type: FLOWER }; })
      .concat(P.keys.map(function (p) { return { pos: p, type: KEY }; }));
    P.allFlowersMask = 0;
    P.pickups.forEach(function (p, i) {
      if (p.type === FLOWER) P.allFlowersMask |= (1 << i);
    });
    return P;
  }

  function indexOfPos(list, r, c) {
    for (var i = 0; i < list.length; i++) {
      var p = list[i].pos || list[i];
      if (p[0] === r && p[1] === c) return i;
    }
    return -1;
  }

  function initialState(P) {
    return { r: P.start[0], c: P.start[1], picked: 0, gone: 0, opened: 0, moves: 0, boatEntry: -1 };
  }

  function keysHeld(P, s) {
    var held = 0;
    P.pickups.forEach(function (p, i) {
      if (p.type === KEY && (s.picked & (1 << i))) held++;
    });
    var used = 0;
    for (var i = 0; i < P.gates.length; i++) if (s.opened & (1 << i)) used++;
    return held - used;
  }

  function flowersDone(P, s) {
    return (s.picked & P.allFlowersMask) === P.allFlowersMask;
  }

  // چرا نمی‌شود رفت؟ null یعنی می‌شود رفت.
  function blockReason(P, s, r, c) {
    if (r < 0 || c < 0 || r >= P.rows || c >= P.cols) return 'edge';
    var t = P.grid[r][c];
    if (t === TREE) return 'tree';
    if (t === SEA) return 'sea';
    if (t === BOAT && (s.gone & (1 << indexOfPos(P.boats, r, c)))) return 'gone';
    if (t === GATE) {
      var gi = indexOfPos(P.gates, r, c);
      if (!(s.opened & (1 << gi)) && keysHeld(P, s) <= 0) return 'locked';
    }
    if (t === CASTLE && !flowersDone(P, s)) return 'flowers';
    return null;
  }

  function step(P, s, dr, dc) {
    if (!((dr === 0 && (dc === -1 || dc === 1)) ||
          (dc === 0 && (dr === -1 || dr === 1)))) return null;
    var nr = s.r + dr, nc = s.c + dc;
    if (blockReason(P, s, nr, nc)) return null;

    var ns = { r: nr, c: nc, picked: s.picked, gone: s.gone, opened: s.opened,
               moves: s.moves + 1, boatEntry: -1 };

    // قایق فقط بعد از عبور دور می‌شود؛ برگشت به خانه‌ی ورود آن را مصرف نمی‌کند.
    // حالت‌های قدیمی بدون boatEntry همچنان خروج را یک عبور حساب می‌کنند.
    if (P.grid[s.r][s.c] === BOAT && s.boatEntry !== nr * P.cols + nc) {
      ns.gone |= (1 << indexOfPos(P.boats, s.r, s.c));
    }

    var t = P.grid[nr][nc];
    if (t === BOAT) {
      ns.boatEntry = s.r * P.cols + s.c;
    } else if (t === GATE) {
      var gi = indexOfPos(P.gates, nr, nc);
      if (!(ns.opened & (1 << gi))) ns.opened |= (1 << gi);   // یک کلید خرج شد
    } else if (t === FLOWER || t === KEY) {
      ns.picked |= (1 << indexOfPos(P.pickups, nr, nc));
    }
    return ns;
  }

  function ferryTarget(P, s) {
    if (P.grid[s.r][s.c] !== DOCK) return null;
    for (var i = 0; i < P.ferries.length; i++) {
      var a = P.ferries[i][0], b = P.ferries[i][1];
      if (a[0] === s.r && a[1] === s.c) return b;
      if (b[0] === s.r && b[1] === s.c) return a;
    }
    return null;
  }

  function ferry(P, s) {
    var to = ferryTarget(P, s);
    if (!to) return null;
    var ns = { r: to[0], c: to[1], picked: s.picked, gone: s.gone, opened: s.opened,
               moves: s.moves + 1, boatEntry: -1 };
    return ns;
  }

  function isWin(P, s) {
    return s.r === P.castle[0] && s.c === P.castle[1] && flowersDone(P, s);
  }

  var DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  // کم‌ترین تعداد حرکت تا برد؛ اگر راهی نباشد null
  function solve(P, from) {
    var start = from || initialState(P);
    if (isWin(P, start)) return 0;
    var seen = Object.create(null);
    var queue = [{ r: start.r, c: start.c, picked: start.picked, gone: start.gone,
                   opened: start.opened, boatEntry: entryOf(start), moves: 0 }];
    seen[sig(queue[0])] = true;

    for (var head = 0; head < queue.length; head++) {
      var s = queue[head];
      var nexts = [];
      for (var d = 0; d < 4; d++) nexts.push(step(P, s, DIRS[d][0], DIRS[d][1]));
      nexts.push(ferry(P, s));

      for (var i = 0; i < nexts.length; i++) {
        var ns = nexts[i];
        if (!ns) continue;
        if (isWin(P, ns)) return ns.moves;
        var k = sig(ns);
        if (seen[k]) continue;
        seen[k] = true;
        queue.push(ns);
      }
    }
    return null;
  }

  // چند حرکت اول از کوتاه‌ترین راه — برای راهنمای تصویری
  // خروجی: آرایه‌ای از {r, c, dir} یا [] اگر راهی نباشد
  function firstSteps(P, from, count) {
    var start = from || initialState(P);
    var want = count || 1;
    if (isWin(P, start)) return [];

    var seen = Object.create(null);
    var first = { r: start.r, c: start.c, picked: start.picked, gone: start.gone,
                  opened: start.opened, boatEntry: entryOf(start), moves: 0, path: [] };
    var queue = [first];
    seen[sig(first)] = true;
    var names = ['up', 'down', 'left', 'right', 'ferry'];

    for (var head = 0; head < queue.length; head++) {
      var s = queue[head];
      var nexts = [];
      for (var d = 0; d < 4; d++) nexts.push(step(P, s, DIRS[d][0], DIRS[d][1]));
      nexts.push(ferry(P, s));

      for (var i = 0; i < nexts.length; i++) {
        var ns = nexts[i];
        if (!ns) continue;
        ns.path = s.path.concat([{ r: ns.r, c: ns.c, dir: names[i] }]);
        if (isWin(P, ns)) return ns.path.slice(0, want);
        var k = sig(ns);
        if (seen[k]) continue;
        seen[k] = true;
        queue.push(ns);
      }
    }
    return [];
  }

  function entryOf(s) {
    return typeof s.boatEntry === 'number' ? s.boatEntry : -1;
  }

  function sig(s) {
    return s.r + ',' + s.c + ',' + s.picked + ',' + s.gone + ',' + s.opened + ',' + entryOf(s);
  }

  root.GameRules = {
    TILES: { GRASS: GRASS, TREE: TREE, SEA: SEA, BOAT: BOAT, KEY: KEY, GATE: GATE, FLOWER: FLOWER, START: START, CASTLE: CASTLE, DOCK: DOCK },
    parse: parse,
    initialState: initialState,
    keysHeld: keysHeld,
    flowersDone: flowersDone,
    blockReason: blockReason,
    step: step,
    ferry: ferry,
    ferryTarget: ferryTarget,
    isWin: isWin,
    solve: solve,
    firstSteps: firstSteps,
    indexOfPos: indexOfPos
  };
})(typeof window !== 'undefined' ? window : globalThis);
