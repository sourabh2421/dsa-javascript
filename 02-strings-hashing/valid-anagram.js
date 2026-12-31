// Day 5 — Valid Anagram
// Same characters, same frequency? Order does not matter.
//
// Brute force: sort both strings and compare. O(n log n) time, O(n) space.
// Sorting builds an order we do not need — only frequency matters.
// Optimised: count up for s in a Map, count down for t.
// A missing character or a count already at 0 means not an anagram.
// Time O(n), space O(k) where k = distinct characters.

function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const count = new Map();
  for (const ch of s) {
    count.set(ch, (count.get(ch) || 0) + 1);
  }
  for (const ch of t) {
    if (!count.get(ch)) return false;
    count.set(ch, count.get(ch) - 1);
  }
  return true;
}

const assert = require("node:assert");
assert.strictEqual(isAnagram("listen", "silent"), true);
assert.strictEqual(isAnagram("anagram", "nagaram"), true);
assert.strictEqual(isAnagram("rat", "car"), false);
assert.strictEqual(isAnagram("aab", "abb"), false);
console.log("valid-anagram: all tests passed");
