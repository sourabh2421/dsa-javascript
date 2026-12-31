// Day 1 (re-solved Day 4) — Move Zeroes
// Move all zeroes to the end, in place, keeping the order of non-zero elements.
//
// Sorting is wrong here: it breaks relative order and costs O(n log n).
// Read/write pointers: `write` marks where the next non-zero element goes.
// Time O(n), space O(1).

function moveZeroes(nums) {
  let write = 0;
  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== 0) {
      [nums[write], nums[read]] = [nums[read], nums[write]];
      write++;
    }
  }
  return nums;
}

const assert = require("node:assert");
assert.deepStrictEqual(moveZeroes([0, 1, 0, 3, 12]), [1, 3, 12, 0, 0]);
assert.deepStrictEqual(moveZeroes([0]), [0]);
assert.deepStrictEqual(moveZeroes([1, 2]), [1, 2]);
console.log("move-zeroes: all tests passed");
