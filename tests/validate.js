'use strict';

const assert = require('node:assert/strict');

globalThis.window = globalThis;
require('../levels.js');
require('../solver.js');

const allowedTiles = new Set(['.', '#', '~', 'B', 'K', 'G', 'F', 'S', 'C', 'D']);
const directions = {
  up: [-1, 0],
  down: [1, 0],
  left: [0, -1],
  right: [0, 1]
};

assert.ok(Array.isArray(globalThis.LEVELS), 'LEVELS must be an array');
assert.ok(globalThis.LEVELS.length > 0, 'At least one level is required');

globalThis.LEVELS.forEach((level, index) => {
  const label = `Level ${index + 1}`;
  assert.ok(Array.isArray(level.map) && level.map.length > 0, `${label} needs a map`);

  const width = level.map[0].length;
  assert.ok(width > 0, `${label} cannot be empty`);
  assert.ok(level.map.every((row) => row.length === width), `${label} rows must have equal width`);

  const tiles = level.map.join('');
  assert.equal([...tiles].filter((tile) => tile === 'S').length, 1, `${label} needs one start`);
  assert.equal([...tiles].filter((tile) => tile === 'C').length, 1, `${label} needs one castle`);
  assert.ok(tiles.includes('F'), `${label} needs at least one flower`);
  assert.ok([...tiles].every((tile) => allowedTiles.has(tile)), `${label} contains an unknown tile`);

  const parsed = globalThis.GameRules.parse(level);
  const shortest = globalThis.GameRules.solve(parsed);
  assert.ok(Number.isInteger(shortest) && shortest > 0, `${label} must be solvable`);

  let state = globalThis.GameRules.initialState(parsed);
  let steps = 0;

  while (!globalThis.GameRules.isWin(parsed, state) && steps <= shortest) {
    const hint = globalThis.GameRules.firstSteps(parsed, state, 1)[0];
    assert.ok(hint, `${label} shortest-path hint must exist`);

    if (hint.dir === 'ferry') {
      state = globalThis.GameRules.ferry(parsed, state);
    } else {
      const delta = directions[hint.dir];
      assert.ok(delta, `${label} returned an invalid direction`);
      state = globalThis.GameRules.step(parsed, state, delta[0], delta[1]);
    }

    assert.ok(state, `${label} hint must produce a valid move`);
    steps += 1;
  }

  assert.ok(globalThis.GameRules.isWin(parsed, state), `${label} hint path must reach the castle`);
  assert.equal(steps, shortest, `${label} hint path must match the shortest solution`);
});

console.log(`Validated ${globalThis.LEVELS.length} levels and their shortest paths.`);
