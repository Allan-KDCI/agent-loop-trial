import assert from 'node:assert/strict';
import { test } from 'node:test';
import { setTimeout as wait } from 'node:timers/promises';
import { applyDiscount } from '../src/basket.js';

test('a discount never raises the price or goes below zero', async () => {
  await wait(15_000); // stands in for a slow browser or install test
  for (let amount = 0; amount <= 2_000; amount += 7) {
    for (let percent = 0; percent <= 100; percent += 1) {
      const result = applyDiscount(amount, percent);
      assert.ok(result >= 0 && result <= amount);
    }
  }
});
