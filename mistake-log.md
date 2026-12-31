# Mistake log

Wrong pattern, edge case, or complexity error — reviewed weekly, re-solved after 3 days.

| Day | Problem | Mistake | Fix |
|---|---|---|---|
| 1 | Move Zeroes | Sorting breaks the relative order of non-zero elements; sort cost O(n log n) dominates | Read/write pointers, one pass O(n), order preserved |
| 2 | Maximum Subarray | Continued a negative streak instead of restarting | If `current` goes negative, restart at the next element |
| 4 | Rotate Array | Forgot `k` can be larger than `n` | `k %= n` before the triple reversal |
| 5 | Valid Anagram | Said space O(1) | Space is O(k), k = distinct characters in the Map (max 26 for lowercase letters) |
| 5 | First Unique Character | `int` instead of `let`, loop stopped one character early, missing `if`, returned `[i]` and `false` | `let`, `i < s.length`, return `i`, return `-1` when none |
| 6 | Group Anagrams | Wrote `groups.value()` | Map method is `groups.values()` (with s) |
