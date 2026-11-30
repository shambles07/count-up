// Board-rule tests for game.js (run: npm test).
const test = require('node:test');
const assert = require('node:assert/strict');
const Game = require('../game.js');

let id = 1000;
const grid = (rows) => rows.map((r) => r.map((v) => (v ? { id: id++, value: v } : null)));
const values = (g) => g.map((r) => r.map((t) => (t ? t.value : 0)));

test('merges equal neighbours once per move', () => {
  const res = Game.move(grid([[2, 2, 2, 2], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]), 'left');
  assert.deepEqual(values(res.grid)[0], [4, 4, 0, 0]);
  assert.equal(res.gained, 8);
  assert.deepEqual(res.merged, [4, 4]);
});

test('does not count a move that changes nothing', () => {
  const res = Game.move(grid([[2, 4, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]), 'left');
  assert.equal(res.moved, false);
});

test('reports a win when 2048 is made', () => {
  const res = Game.move(grid([[1024, 1024, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]), 'right');
  assert.equal(res.won, true);
  assert.deepEqual(values(res.grid)[0], [0, 0, 0, 2048]);
});

test('detects a stuck board', () => {
  assert.equal(Game.hasMoves(grid([[2, 4, 2, 4], [4, 2, 4, 2], [2, 4, 2, 4], [4, 2, 4, 2]])), false);
});

test('rejects malformed saved grids', () => {
  assert.equal(Game.isGrid([[null]]), false);
  assert.equal(Game.isGrid(grid([[3, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]])), false);
  assert.equal(Game.isGrid(Game.newGrid()), true);
});
