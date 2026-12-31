// Day 3 — Reverse Array In Place
// Two pointers from both ends, swap, move inward. No extra array.
// Time O(n), space O(1).

function reverseArray(nums) {
  let left = 0;
  let right = nums.length - 1;
  while (left < right) {
    [nums[left], nums[right]] = [nums[right], nums[left]];
    left++;
    right--;
  }
  return nums;
}

const assert = require("node:assert");
assert.deepStrictEqual(reverseArray([1, 2, 3, 4, 5]), [5, 4, 3, 2, 1]);
assert.deepStrictEqual(reverseArray([1, 2]), [2, 1]);
assert.deepStrictEqual(reverseArray([]), []);
console.log("reverse-array: all tests passed");
