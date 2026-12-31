// Day 3 — Two Sum
// Return indices of the two numbers that add up to target.
//
// Brute force: check every pair. O(n^2) time, O(1) space.
// Optimised: for each number, the partner needed is target - num.
// Store seen numbers in a Map (value -> index) and look the partner up in O(1).
// Time O(n), space O(n).

function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }
    seen.set(nums[i], i);
  }
  return [];
}

const assert = require("node:assert");
assert.deepStrictEqual(twoSum([2, 7, 11, 15], 9), [0, 1]);
assert.deepStrictEqual(twoSum([3, 2, 4], 6), [1, 2]);
assert.deepStrictEqual(twoSum([3, 3], 6), [0, 1]);
console.log("two-sum: all tests passed");
