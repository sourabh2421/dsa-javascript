// Day 2 — Maximum Subarray (Kadane's algorithm)
// Find the contiguous subarray with the largest sum.
//
// Brute force: try every subarray. O(n^2) time.
// Kadane's: at each element, either extend the current subarray or restart
// from this element — whichever is bigger. A negative running sum only
// drags the future down, so drop it.
// Time O(n), space O(1).

function maxSubArray(nums) {
  let current = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i]);
    best = Math.max(best, current);
  }
  return best;
}

const assert = require("node:assert");
assert.strictEqual(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);
assert.strictEqual(maxSubArray([1]), 1);
assert.strictEqual(maxSubArray([-3, -1, -2]), -1);
console.log("maximum-subarray: all tests passed");
