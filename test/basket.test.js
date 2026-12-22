import assert from 'node:assert/strict';
import { test } from 'node:test';
import { applyDiscount, total } from '../src/basket.js';

test('total multiplies price by quantity', () => {
  assert.equal(total([{ price: 250, quantity: 2 }, { price: 100, quantity: 1 }]), 600);
  assert.equal(total([]), 0);
});

test('applyDiscount rounds to the nearest cent', () => {
  assert.equal(applyDiscount(999, 10), 899);
  assert.equal(applyDiscount(500, 0), 500);
  assert.equal(applyDiscount(500, 100), 0);
});

test('applyDiscount rejects a percentage out of range', () => {
  assert.throws(() => applyDiscount(500, 101), RangeError);
  assert.throws(() => applyDiscount(500, -1), RangeError);
  assert.throws(() => applyDiscount(500, Number.NaN), RangeError);
});
