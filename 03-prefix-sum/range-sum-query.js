// Day 7 — Range Sum Query (Prefix Sum)
// Answer sum(left..right) many times.
//
// Brute force: loop from left to right for every query.
// q queries -> O(q * n) time, O(1) space. Overlapping ranges re-add the
// same elements again and again.
// Optimised: prefix[i] = sum of the first i elements, starting with 0 so
// a query from index 0 needs no special case.
// sum(left..right) = prefix[right + 1] - prefix[left].
// Build O(n) time, O(n) space. Each query O(1).

function buildPrefix(nums) {
  const prefix = [0];
  for (let i = 0; i < nums.length; i++) {
    prefix.push(prefix[i] + nums[i]);
  }
  return prefix;
}

function rangeSum(prefix, left, right) {
  return prefix[right + 1] - prefix[left];
}

const assert = require("node:assert");
const prefix = buildPrefix([3, -1, 4, 2, -5, 6]);
assert.deepStrictEqual(prefix, [0, 3, 2, 6, 8, 3, 9]);
assert.strictEqual(rangeSum(prefix, 0, 3), 8);
assert.strictEqual(rangeSum(prefix, 2, 4), 1);
assert.strictEqual(rangeSum(prefix, 1, 5), 6);
assert.strictEqual(rangeSum(prefix, 0, 5), 9);
assert.strictEqual(rangeSum(prefix, 4, 4), -5);
console.log("range-sum-query: all tests passed");
