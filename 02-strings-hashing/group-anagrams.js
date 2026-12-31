// Day 6 — Group Anagrams
// Group words that are anagrams of each other.
//
// Brute force: compare every word with every other word and check if they
// are anagrams. O(n^2 * m log m) time when each check sorts (n words,
// word length m). The same words get compared again and again.
// Optimised: sorting a word's letters gives one common key for its whole
// group ("eat", "tea", "ate" all -> "aet"). Compute each key once and put
// the word into a Map from key -> group.
// Time O(n * m log m), space O(n * m).

function groupAnagrams(strs) {
  const groups = new Map();
  for (const word of strs) {
    const key = word.split("").sort().join("");
    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key).push(word);
  }
  return [...groups.values()];
}

const assert = require("node:assert");
assert.deepStrictEqual(
  groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]),
  [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]
);
assert.deepStrictEqual(groupAnagrams(["ab", "ba", "abc", "cab", "b"]), [
  ["ab", "ba"],
  ["abc", "cab"],
  ["b"],
]);
assert.deepStrictEqual(groupAnagrams(["listen", "silent", "enlist", "hello"]), [
  ["listen", "silent", "enlist"],
  ["hello"],
]);
assert.deepStrictEqual(groupAnagrams([]), []);
assert.deepStrictEqual(groupAnagrams(["", ""]), [["", ""]]);
console.log("group-anagrams: all tests passed");
