# Array Patterns — Teaching Workspace

A guided mini-course on the core array-problem patterns (two pointers, sliding
window, prefix sums), built with the `teach` skill. Sister course to
[`../../timeAndSpaceComplextiy/`](../../timeAndSpaceComplextiy/).

**Open [`index.html`](index.html) in a browser to start.**

## Mission

Crack coding interviews: read an array problem, recognise which pattern it wants
within the first minutes, code the standard template from memory, and explain
why it beats the brute force. Built for a complete beginner — one small win per
lesson. Full statement in [`MISSION.md`](MISSION.md).

## Layout

```
claude-teach/
├── index.html               # course hub — start here
├── MISSION.md               # why the user is learning this (steers everything)
├── RESOURCES.md             # curated high-trust sources + communities
├── GLOSSARY.md              # canonical vocabulary (grows one lesson at a time)
├── NOTES.md                 # teaching preferences + session log
├── assets/                  # reusable components shared by every lesson
│   ├── lesson.css           #   shared Tufte-style stylesheet
│   ├── quiz.js              #   retrieval-practice quiz widget
│   └── array-viz.js         #   array + pointer diagram renderer
├── lessons/                 # the lessons themselves (NNNN-slug.html)
│   ├── 0001-two-pointers-opposite-ends.html
│   ├── 0002-same-direction-read-write-pointers.html
│   ├── 0003-sliding-window-fixed-size.html
│   ├── 0004-sliding-window-variable-size.html
│   └── 0005-prefix-sums.html
├── reference/               # print-friendly, revisitable
│   ├── patterns-cheat-sheet.html   # trigger → template → complexity, all 5 patterns
│   ├── glossary.html               # HTML mirror of GLOSSARY.md
│   └── resources.html              # HTML mirror of RESOURCES.md
└── learning-records/        # decision-grade insights that steer future sessions
    ├── 0001-starting-point.md
    ├── 0002-lesson1-retrieval-check.md
    ├── 0003-neighbor-comparison-misconception.md
    ├── 0004-restart-requested.md
    ├── 0005-lesson2-declared-done.md
    └── 0006-lesson3-fixed-window-demonstrated.md
```

## Progress

All five planned patterns are taught.

| # | Pattern | Trigger | Lesson |
| - | ------- | ------- | ------ |
| 1 | Opposite-ends two pointers | Sorted array, find a pair | ✅ [`0001`](lessons/0001-two-pointers-opposite-ends.html) |
| 2 | Same-direction two pointers (read / write) | Remove, keep or dedupe in place | ✅ [`0002`](lessons/0002-same-direction-read-write-pointers.html) |
| 3 | Sliding window — fixed size | Best of every run of exactly *k* | ✅ [`0003`](lessons/0003-sliding-window-fixed-size.html) |
| 4 | Sliding window — variable size | Longest / shortest run under a rule | ✅ [`0004`](lessons/0004-sliding-window-variable-size.html) |
| 5 | Prefix sums | Totals of many ranges of one array | ✅ [`0005`](lessons/0005-prefix-sums.html) |

## Practice problems

One file per problem, in [`arrays/`](..). Each has the LeetCode statement and a
link in its header comment; the solution is yours to write.

| Lesson | Problem | File |
| ------ | ------- | ---- |
| 1 | [167. Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) | [`twoSumSorted.js`](../twoSumSorted.js) |
| 1 | Reverse an Array in Place _(not a LeetCode problem)_ | [`reverseInPlace.js`](../reverseInPlace.js) |
| 2 | [26. Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/) | [`removeDuplicates.js`](../removeDuplicates.js) |
| 2 | [27. Remove Element](https://leetcode.com/problems/remove-element/) | [`removeElement.js`](../removeElement.js) |
| 2 | [283. Move Zeroes](https://leetcode.com/problems/move-zeroes/) | [`moveZeroes.js`](../moveZeroes.js) |
| 2 | [905. Sort Array By Parity](https://leetcode.com/problems/sort-array-by-parity/) | [`sortArrayByParity.js`](../sortArrayByParity.js) |
| 2 | [80. Remove Duplicates from Sorted Array II](https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/) | [`removeDuplicatesII.js`](../removeDuplicatesII.js) |
| 3 | [643. Maximum Average Subarray I](https://leetcode.com/problems/maximum-average-subarray-i/) | [`maxAverageSubarray.js`](../maxAverageSubarray.js) |
| 4 | [1004. Max Consecutive Ones III](https://leetcode.com/problems/max-consecutive-ones-iii/) | [`maxConsecutiveOnesIII.js`](../maxConsecutiveOnesIII.js) |
| 4 | [209. Minimum Size Subarray Sum](https://leetcode.com/problems/minimum-size-subarray-sum/) | [`minSubArrayLen.js`](../minSubArrayLen.js) |
| 5 | [303. Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/) | [`rangeSumQuery.js`](../rangeSumQuery.js) |
| 5 | [724. Find Pivot Index](https://leetcode.com/problems/find-pivot-index/) | [`findPivotIndex.js`](../findPivotIndex.js) |

## More practice — 10 extra problems, chosen for interview frequency

Same format: LeetCode statement in the file, link in the header comment,
solution left for you. Picked two per pattern, favouring problems that come up
often at Amazon, Meta, Google, Microsoft and similar companies (company tags
per LeetCode discussion threads and community trackers).

| Lesson | Problem | Companies (reported) | File |
| ------ | ------- | --------------------- | ---- |
| 1 | [11. Container With Most Water](https://leetcode.com/problems/container-with-most-water/) | Amazon, Google, Microsoft, Bloomberg, Apple | [`containerWithMostWater.js`](../containerWithMostWater.js) |
| 1 | [15. 3Sum](https://leetcode.com/problems/3sum/) | Meta, Amazon, Microsoft — one of the most repeated interview questions overall | [`threeSum.js`](../threeSum.js) |
| 2 | [88. Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/) | Meta, Amazon, Microsoft, Apple, Bloomberg | [`mergeSortedArray.js`](../mergeSortedArray.js) |
| 2 | [443. String Compression](https://leetcode.com/problems/string-compression/) | Google, Amazon, Microsoft | [`stringCompression.js`](../stringCompression.js) |
| 3 | [567. Permutation in String](https://leetcode.com/problems/permutation-in-string/) | Microsoft, Amazon, Meta | [`permutationInString.js`](../permutationInString.js) |
| 3 | [1456. Maximum Number of Vowels in a Substring of Given Length](https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/) | Amazon, Google | [`maxVowels.js`](../maxVowels.js) |
| 4 | [3. Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) | Amazon, Meta, Bloomberg — the canonical variable-window problem | [`longestSubstringWithoutRepeating.js`](../longestSubstringWithoutRepeating.js) |
| 4 | [76. Minimum Window Substring](https://leetcode.com/problems/minimum-window-substring/) (Hard) | Meta, Amazon, Google, Microsoft, LinkedIn | [`minimumWindowSubstring.js`](../minimumWindowSubstring.js) |
| 5 | [560. Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) | Meta, Google, Amazon, Microsoft | [`subarraySumEqualsK.js`](../subarraySumEqualsK.js) |
| 5 | [238. Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/) | Amazon, Meta, Microsoft, Apple — prefix/suffix product, same idea as prefix sum without the sum | [`productExceptSelf.js`](../productExceptSelf.js) |

Two are worth a heads-up before you start:

- **3Sum** builds on Lesson 1: sort first, then fix one number and run opposite-ends two pointers on the rest, skipping duplicate values so the output has no repeated triplets.
- **Subarray Sum Equals K** and **Minimum Window Substring** don't fit the plain templates from Lessons 4–5 on their own — `nums` can be negative here, so a shrinking window can't be trusted to only get smaller (the same trap Lesson 4 flagged), and the fix is a prefix sum paired with a hash map of counts seen so far. Ask your teacher before diving in if that combination isn't already familiar.

## How to continue

The lessons are done; what is left is fluency. In a Claude Code session in this
repo, ask your teacher to:

- check one of your solutions in `arrays/*.js`,
- quiz you on a lesson (spaced a few days apart works best),
- run a mixed round where you name the pattern from the problem statement alone.
