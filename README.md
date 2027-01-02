# DSA in JavaScript — Sourabh Singh

Restarting DSA from the basics, one pattern at a time. 14-week roadmap,
~2 hours a day, 6 days a week, target ~200 quality problems solved and re-solved.

Every file here is a problem I actually studied: brute force first, then the
optimised approach, complexity, and test cases that run with plain `node`.

```bash
node 01-arrays/two-sum.js
```

I post what I learn daily on [LinkedIn](https://www.linkedin.com/in/sourabh-singh-764137286/).

## Progress

| Day | Topic | Problems |
|---|---|---|
| 1 | Big O + arrays intro | [Contains Duplicate](01-arrays/contains-duplicate.js), [Move Zeroes](01-arrays/move-zeroes.js) |
| 2 | One-pass arrays, Kadane's | [Maximum Subarray](01-arrays/maximum-subarray.js), [Best Time to Buy and Sell Stock](01-arrays/best-time-to-buy-and-sell-stock.js) |
| 3 | Hash map complement, two pointers | [Two Sum](01-arrays/two-sum.js), [Reverse Array In Place](01-arrays/reverse-array.js) |
| 4 | Triple reversal | [Rotate Array](01-arrays/rotate-array.js), Move Zeroes re-solve |
| 5 | Strings + hashing | [Valid Anagram](02-strings-hashing/valid-anagram.js), [First Unique Character](02-strings-hashing/first-unique-character.js) |
| 6 | Grouping with a Map key | [Group Anagrams](02-strings-hashing/group-anagrams.js) |
| 7 | Prefix sum | [Range Sum Query](03-prefix-sum/range-sum-query.js) |

## Patterns banked so far

- "Have I seen this before?" → `Set` / `Map`, O(1) lookup
- "Same characters / frequency" → Map count up, count down
- "First with count 1" → count everything first, then scan again
- "Group by the same property" → one common key per group, Map of key → group
- "Sum of a range, asked many times" → prefix sums, one subtraction per query
- Contiguous subarray, best-so-far → Kadane's: restart or extend
- Rotate in place → triple reversal, `k %= n` first
- Move elements, keep order → read/write pointers

Mistakes and re-solves are tracked in [mistake-log.md](mistake-log.md).
