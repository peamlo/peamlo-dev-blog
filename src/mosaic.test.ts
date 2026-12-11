// npm test  (node --test; Node strips the types)
import assert from 'node:assert/strict';
import test from 'node:test';
import { cell, toMosaic } from './mosaic.ts';

test('cell follows the README formula, block elements included', () => {
  assert.equal(cell(0), ' ');
  assert.equal(cell(62), '🬻'); // the README heart's first cell
  assert.equal(cell(12), '🬋'); // middle third: the rule
  assert.equal(cell(21), '▌');
  assert.equal(cell(63), '█');
});

test('pixels become cells, grouped into runs by ink', () => {
  assert.deepEqual(toMosaic(['rr..gg', 'rr..gg', 'rr..gg']), [
    [{ ink: 'red', text: '█ ' }, { ink: 'green', text: '█' }],
  ]);
  assert.deepEqual(toMosaic(['w.', '..', '..']), [[{ ink: undefined, text: '🬀' }]]);
});

test('a cell that mixes two inks fails', () => {
  assert.throws(() => toMosaic(['rg', '..', '..']), /mixes/);
});
