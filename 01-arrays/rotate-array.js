// Day 4 — Rotate Array
// Rotate right by k steps, in place.
//
// Extra-array approach is O(n) space. Triple reversal does it in O(1):
//   [1,2,3,4,5,6,7], k = 3
//   reverse all        -> [7,6,5,4,3,2,1]
//   reverse first k    -> [5,6,7,4,3,2,1]
//   reverse the rest   -> [5,6,7,1,2,3,4]
// k can be larger than n, so k %= n first.
// Time O(n), space O(1).

function reverse(nums, left, right) {
  while (left < right) {
    [nums[left], nums[right]] = [nums[right], nums[left]];
    left++;
    right--;
  }
}

function rotate(nums, k) {
  const n = nums.length;
  if (n === 0) return nums;
  k %= n;
  reverse(nums, 0, n - 1);
  reverse(nums, 0, k - 1);
  reverse(nums, k, n - 1);
  return nums;
}

const assert = require("node:assert");
assert.deepStrictEqual(rotate([1, 2, 3, 4, 5, 6, 7], 3), [5, 6, 7, 1, 2, 3, 4]);
assert.deepStrictEqual(rotate([-1, -100, 3, 99], 2), [3, 99, -1, -100]);
assert.deepStrictEqual(rotate([1, 2], 3), [2, 1]);
console.log("rotate-array: all tests passed");
