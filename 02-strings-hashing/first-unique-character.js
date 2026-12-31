// Day 5 — First Unique Character
// Index of the first character that appears exactly once, else -1.
//
// Brute force: for each character, rescan the string to count it. O(n^2).
// Optimised: two passes. First count everything in a Map — you cannot
// decide uniqueness until the full string is counted. Then scan again
// and return the first index whose count is 1.
// Time O(n), space O(k) where k = distinct characters.

function firstUniqChar(s) {
  const count = new Map();
  for (const ch of s) {
    count.set(ch, (count.get(ch) || 0) + 1);
  }
  for (let i = 0; i < s.length; i++) {
    if (count.get(s[i]) === 1) return i;
  }
  return -1;
}

const assert = require("node:assert");
assert.strictEqual(firstUniqChar("leetcode"), 0);
assert.strictEqual(firstUniqChar("loveleetcode"), 2);
assert.strictEqual(firstUniqChar("aabb"), -1);
console.log("first-unique-character: all tests passed");
