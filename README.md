# NamasteDSA

Solutions to problems solved as part of the NamasteDSA course by Akshay Saini, written in JavaScript.

## Structure

Problems are grouped by the section they appear in during the course.

```
namasteDSA/
├── arrays/
│   ├── claude-teach/           # guided Array Patterns mini-course (open index.html)
│   └── *.js                    # one file per problem (see the Arrays table)
├── timeAndSpaceComplextiy/     # guided Big-O mini-course (open index.html)
│   ├── lessons/                # 6 interactive HTML lessons
│   ├── reference/              # cheat sheet, glossary, resources
│   └── index.html              # course hub
└── warmUp/
    ├── countDigits.js
    ├── countNegatives.js
    ├── findLargest.js
    ├── palindrome.js
    ├── reverse.js
    ├── searchElement.js
    ├── secondLargest.js
    └── starPatterns.js
```

## Running the tests

Every problem file ends with its own tests, built on the shared helper in `testUtils.js`. Run a file with Node to see a ✅ or ❌ for each case and a pass/fail count:

```sh
node arrays/maxProfit.js
```

## Problems

### Warm Up

| Problem                                                               | File                       |
| --------------------------------------------------------------------- | -------------------------- |
| Count Digits                                                          | `warmUp/countDigits.js`    |
| Count Negatives                                                       | `warmUp/countNegatives.js` |
| Find Largest                                                          | `warmUp/findLargest.js`    |
| [Palindrome Number](https://leetcode.com/problems/palindrome-number/) | `warmUp/palindrome.js`     |
| [Reverse Integer](https://leetcode.com/problems/reverse-integer/)     | `warmUp/reverse.js`        |
| Search Element                                                        | `warmUp/searchElement.js`  |
| Second Largest                                                        | `warmUp/secondLargest.js`  |
| Star Patterns                                                         | `warmUp/starPatterns.js`   |

### Arrays

| Problem                                                                                                   | File                         |
| --------------------------------------------------------------------------------------------------------- | ---------------------------- |
| [Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/) | `arrays/removeDuplicates.js` |
| [Remove Element](https://leetcode.com/problems/remove-element/)                                           | `arrays/removeElement.js`    |
| [Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/)      | `arrays/twoSumSorted.js`     |
| Reverse an Array in Place                                                                                 | `arrays/reverseInPlace.js`   |
| [Move Zeroes](https://leetcode.com/problems/move-zeroes/)                                                 | `arrays/moveZeroes.js`       |
| [Remove Duplicates from Sorted Array II](https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/) | `arrays/removeDuplicatesII.js` |
| [Sort Array By Parity](https://leetcode.com/problems/sort-array-by-parity/)                               | `arrays/sortArrayByParity.js` |
| [Maximum Average Subarray I](https://leetcode.com/problems/maximum-average-subarray-i/)                   | `arrays/maxAverageSubarray.js` |
| [Max Consecutive Ones III](https://leetcode.com/problems/max-consecutive-ones-iii/)                       | `arrays/maxConsecutiveOnesIII.js` |
| [Minimum Size Subarray Sum](https://leetcode.com/problems/minimum-size-subarray-sum/)                     | `arrays/minSubArrayLen.js`   |
| [Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/)                   | `arrays/rangeSumQuery.js`    |
| [Find Pivot Index](https://leetcode.com/problems/find-pivot-index/)                                       | `arrays/findPivotIndex.js`   |
| [Container With Most Water](https://leetcode.com/problems/container-with-most-water/)                    | `arrays/containerWithMostWater.js` |
| [3Sum](https://leetcode.com/problems/3sum/)                                                               | `arrays/threeSum.js`         |
| [Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/)                                   | `arrays/mergeSortedArray.js` |
| [String Compression](https://leetcode.com/problems/string-compression/)                                   | `arrays/stringCompression.js` |
| [Permutation in String](https://leetcode.com/problems/permutation-in-string/)                             | `arrays/permutationInString.js` |
| [Maximum Number of Vowels in a Substring of Given Length](https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/) | `arrays/maxVowels.js` |
| [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) | `arrays/longestSubstringWithoutRepeating.js` |
| [Minimum Window Substring](https://leetcode.com/problems/minimum-window-substring/)                       | `arrays/minimumWindowSubstring.js` |
| [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/)                              | `arrays/subarraySumEqualsK.js` |
| [Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/)                | `arrays/productExceptSelf.js` |

## Array Patterns

A beginner-paced, interview-focused mini-course on the core array-problem
patterns — two pointers, sliding window, prefix sums. Open
[`arrays/claude-teach/index.html`](arrays/claude-teach/index.html) in a browser.

| # | Pattern | Lesson |
| - | ------- | ------ |
| 1 | Opposite-ends two pointers | [`0001`](arrays/claude-teach/lessons/0001-two-pointers-opposite-ends.html) — reverse in place, two-sum on a sorted array |
| 2 | Same-direction two pointers (read / write) | [`0002`](arrays/claude-teach/lessons/0002-same-direction-read-write-pointers.html) — decodes your own `removeDuplicates.js` |
| 3 | Sliding window — fixed size | [`0003`](arrays/claude-teach/lessons/0003-sliding-window-fixed-size.html) — best of every run of k |
| 4 | Sliding window — variable size | [`0004`](arrays/claude-teach/lessons/0004-sliding-window-variable-size.html) — longest / shortest run under a rule |
| 5 | Prefix sums | [`0005`](arrays/claude-teach/lessons/0005-prefix-sums.html) — any range total in O(1) |

Practice problems for each lesson (with LeetCode links) are listed in
[`arrays/claude-teach/README.md`](arrays/claude-teach/README.md); every problem file
in `arrays/` also carries its LeetCode link in the header comment.

Reference: [Patterns Cheat Sheet](arrays/claude-teach/reference/patterns-cheat-sheet.html) ·
[Glossary](arrays/claude-teach/reference/glossary.html) ·
[Resources](arrays/claude-teach/reference/resources.html)

## Time & Space Complexity

A self-contained, interview-focused mini-course on Big-O. Open
[`timeAndSpaceComplextiy/index.html`](timeAndSpaceComplextiy/index.html) in a browser.

| #   | Lesson                                                                                            | Covers                                                          |
| --- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| 1   | [What Big-O Actually Measures](timeAndSpaceComplextiy/lessons/0001-what-big-o-measures.html)                       | growth vs. time; drop constants and lower-order terms          |
| 2   | [From Loops to Big-O: Linear & Nested](timeAndSpaceComplextiy/lessons/0002-loops-to-big-o-linear-and-nested.html) | single / sequential / nested / triangular loops; `O(n·m)`      |
| 3   | [Logarithmic Loops](timeAndSpaceComplextiy/lessons/0003-logarithmic-loops.html)                                   | `i *= 2`, `n = n / 10`, binary search, `O(n log n)`            |
| 4   | [Ranking the Common Classes](timeAndSpaceComplextiy/lessons/0004-ranking-the-common-classes.html)                 | `O(1)`…`O(n!)` ordering; a named algorithm for each            |
| 5   | [Space Complexity & the Call Stack](timeAndSpaceComplextiy/lessons/0005-space-complexity-and-the-call-stack.html) | auxiliary memory; recursion call stack; output assumptions     |
| 6   | ["Can You Do Better?"](timeAndSpaceComplextiy/lessons/0006-can-you-do-better.html)                                | bottleneck analysis; hash / sort / precompute; Two Sum worked  |

Reference: [Big-O Cheat Sheet](timeAndSpaceComplextiy/reference/big-o-cheat-sheet.html) ·
[Glossary](timeAndSpaceComplextiy/reference/glossary.html) ·
[Resources](timeAndSpaceComplextiy/reference/resources.html)

## Language

All solutions are written in **JavaScript**.
