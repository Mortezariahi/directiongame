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
const rules = globalThis.GameRules;

// Boarding is reversible until the princess lands somewhere other than her entry tile.
{
  const parsed = rules.parse({ map: ['S.BFC'] });
  const initial = Object.freeze(rules.initialState(parsed));
  assert.equal(initial.boatEntry, -1);
  const shore = Object.freeze(rules.step(parsed, initial, 0, 1));
  const boarded = Object.freeze(rules.step(parsed, shore, 0, 1));
  const history = JSON.stringify([initial, shore, boarded]);

  assert.equal(boarded.boatEntry, 1, 'Boarding records the exact entry tile');
  assert.equal(boarded.gone, 0, 'Boarding does not consume a boat');
  const retreat = rules.step(parsed, boarded, 0, -1);
  assert.equal(retreat.gone, 0, 'Returning to the entry tile preserves the boat');
  assert.equal(retreat.boatEntry, -1, 'Landing clears the entry tile');
  assert.equal(retreat.moves, boarded.moves + 1, 'A retreat still counts as a move');

  const reboarded = rules.step(parsed, retreat, 0, 1);
  const crossed = rules.step(parsed, reboarded, 0, 1);
  assert.equal(crossed.gone, 1, 'Landing on another tile consumes the boat once');
  assert.equal(crossed.boatEntry, -1);
  assert.equal(crossed.picked, 1, 'Landing still collects the flower');
  assert.equal(rules.step(parsed, crossed, 0, -1), null, 'A used boat cannot be boarded again');
  assert.equal(JSON.stringify([initial, shore, boarded]), history, 'Moves preserve undo history');

  // There is no clock in the rules: merely checking or hinting while aboard changes nothing.
  for (let i = 0; i < 3; i++) {
    assert.equal(rules.solve(parsed, boarded), 2);
    assert.equal(rules.firstSteps(parsed, boarded, 1)[0].dir, 'right');
  }
  assert.equal(JSON.stringify([initial, shore, boarded]), history, 'Waiting and hints preserve the boat');

  const legacy = { ...boarded };
  delete legacy.boatEntry;
  assert.equal(rules.step(parsed, legacy, 0, -1).gone, 1, 'Legacy states consume conservatively');
}

// Rejected moves never start a departure or change history.
[
  { map: ['F~.', 'SBC'], exits: [[-1, 0], [1, 0], [0, 1]] },
  { map: ['SB#FC'], exits: [[0, 1]] },
  { map: ['SBGFC'], exits: [[0, 1]] },
  { map: ['SBBFC'], gone: 2, exits: [[0, 1]] }
].forEach(({ map, gone, exits }) => {
  const parsed = rules.parse({ map });
  const boarded = Object.freeze({ ...rules.step(parsed, rules.initialState(parsed), 0, 1), gone: gone || 0 });
  const before = JSON.stringify(boarded);
  exits.forEach(([dr, dc]) => assert.equal(rules.step(parsed, boarded, dr, dc), null));
  assert.equal(JSON.stringify(boarded), before, 'Blocked exits leave the boat and player intact');
});

// Only one cardinal step is a move; no-op, diagonal or teleport calls cannot consume a boat.
{
  const parsed = rules.parse({ map: ['.....', 'S.B.C', '..F..'] });
  const shore = rules.step(parsed, rules.initialState(parsed), 0, 1);
  const boarded = Object.freeze(rules.step(parsed, shore, 0, 1));
  [[0, 0], [1, 1], [-1, -1], [0, 2], [0, -2], [2, 0], [0, '1'], [NaN, 0], [Infinity, 0]]
    .forEach(([dr, dc]) => assert.equal(rules.step(parsed, boarded, dr, dc), null));
  assert.equal(boarded.gone, 0);
}

// The boarding side is part of the search state, including searches that begin aboard.
{
  const parsed = rules.parse({ map: ['FSB.C'] });
  const boarded = Object.freeze(rules.step(parsed, rules.initialState(parsed), 0, 1));
  const otherEntry = Object.freeze({ ...boarded, boatEntry: 3 });
  assert.equal(rules.solve(parsed, boarded), 6, 'Retreat, collect and reboard remains solvable');
  assert.equal(rules.firstSteps(parsed, boarded, 1)[0].dir, 'left', 'Hints preserve the entry side');
  assert.equal(rules.solve(parsed, otherEntry), null, 'A different boarding side changes reachability');
  assert.deepEqual(rules.firstSteps(parsed, otherEntry, 3), [], 'Hints never invent a route');
  const wrongCrossing = rules.step(parsed, boarded, 0, 1);
  assert.ok(wrongCrossing, 'The pure move engine can represent a dead end for the UI preflight');
  assert.equal(rules.solve(parsed, wrongCrossing), null);
  assert.equal(boarded.gone, 0, 'Checking a potential dead end does not commit it');
}

// Adjacent boats track their own entry, while dolphin travel clears stale boarding state.
{
  const parsed = rules.parse({ map: ['SBBFC'] });
  const firstBoat = rules.step(parsed, rules.initialState(parsed), 0, 1);
  const secondBoat = rules.step(parsed, firstBoat, 0, 1);
  assert.equal(secondBoat.gone, 1, 'Moving onto a second boat completes the first crossing');
  assert.equal(secondBoat.boatEntry, 1, 'The second boat records the tile it was entered from');
  const landed = rules.step(parsed, secondBoat, 0, 1);
  assert.equal(landed.gone, 3, 'Both completed crossings consume their respective boats');
  assert.equal(rules.solve(parsed), 4);

  const docks = rules.parse({ map: ['SD~DFC'], ferries: [[[0, 1], [0, 3]]] });
  const onDock = Object.freeze({ ...rules.step(docks, rules.initialState(docks), 0, 1), boatEntry: 0 });
  const ferried = rules.ferry(docks, onDock);
  assert.equal(ferried.c, 3);
  assert.equal(ferried.boatEntry, -1);
  assert.equal(ferried.gone, 0);
  assert.equal(onDock.c, 1, 'Ferry travel preserves undo history');
  assert.equal(rules.ferry(docks, rules.initialState(docks)), null);
}

assert.ok(Array.isArray(globalThis.LEVELS), 'LEVELS must be an array');
assert.ok(globalThis.LEVELS.length > 0, 'At least one level is required');

const shortestPaths = [];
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
  shortestPaths.push(shortest);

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

console.log(`Validated boat rules, ${globalThis.LEVELS.length} levels and shortest paths: ${shortestPaths.join(', ')}.`);
