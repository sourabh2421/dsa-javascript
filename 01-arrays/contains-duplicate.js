// Day 1 — Contains Duplicate
// Return true if any value appears at least twice in the array.
//
// Brute force: compare every pair. O(n^2) time, O(1) space.
// Optimised: one pass with a Set. "Have I seen this before?" is O(1) lookup.
// Time O(n), space O(n).

function containsDuplicate(nums) {
  const seen = new Set();
  for (const num of nums) {
    if (seen.has(num)) return true;
    seen.add(num);
  }
  return false;
}

const assert = require("node:assert");
assert.strictEqual(containsDuplicate([1, 2, 3, 1]), true);
assert.strictEqual(containsDuplicate([1, 2, 3, 4]), false);
assert.strictEqual(containsDuplicate([]), false);
console.log("contains-duplicate: all tests passed");
