// Day 2 — Best Time to Buy and Sell Stock
// One buy, one later sell. Return the maximum profit, or 0.
//
// Brute force: every buy day with every later sell day. O(n^2) time.
// Optimised: track the minimum price so far; today's best profit is
// today - minSoFar. One pass.
// Time O(n), space O(1).

function maxProfit(prices) {
  let minSoFar = Infinity;
  let best = 0;
  for (const price of prices) {
    minSoFar = Math.min(minSoFar, price);
    best = Math.max(best, price - minSoFar);
  }
  return best;
}

const assert = require("node:assert");
assert.strictEqual(maxProfit([7, 1, 5, 3, 6, 4]), 5);
assert.strictEqual(maxProfit([7, 6, 4, 3, 1]), 0);
assert.strictEqual(maxProfit([]), 0);
console.log("best-time-to-buy-and-sell-stock: all tests passed");
