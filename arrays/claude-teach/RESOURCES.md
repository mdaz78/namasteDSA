# Array Patterns Resources

Curated, high-trust sources. Knowledge in lessons is drawn from here, not from
guesses. Wisdom comes from the communities at the bottom.

## Knowledge

- [NeetCode — Roadmap & pattern videos](https://neetcode.io/roadmap)
  Free, widely trusted interview-DSA course. The dependency tree is exactly our
  order: Arrays → Two Pointers → Sliding Window. Each topic has a short video
  walking a canonical problem. **Primary source for most lessons.**
- [LeetCode Explore — Two Pointer Technique (in "Arrays 101")](https://leetcode.com/explore/learn/card/fun-with-arrays/)
  Official, beginner-paced. Covers opposite-ends and same-direction pointers
  with in-place array edits. Use for: the mechanics of read/write pointers.
- [LeetCode Discuss — "14 Patterns to Ace Any Coding Interview Question"](https://leetcode.com/discuss/post/4039411/14-Patterns-to-Ace-Any-Coding-Interview-Question/)
  The community reference for pattern recognition. Use for: the "when do I reach
  for this?" cue list. (Origin: Grokking the Coding Interview.)
- [Hello Interview — Maximum Sum of Subarrays of Size K](https://www.hellointerview.com/learn/code/sliding-window/maximum-sum-of-subarrays-of-size-k)
  Fixed-size window in one worked problem: add the entering element, subtract the leaving one, O(n) instead of O(n*k). Use for: Lesson 3 and any fixed-window problem.
- [Grokking the Coding Interview — Sliding Window Pattern](https://www.grokkingthecodinginterview.com/blog/sliding-window-pattern)
  The variable-size template: expand every step, shrink with a while loop, record after shrinking (longest) or inside the shrink loop (shortest); why it is O(n). Use for: Lesson 4.
- [USACO Guide — Introduction to Prefix Sums](https://usaco.guide/silver/prefix-sums)
  Prefix array build, the leading-zero trick, the range formula, O(N + Q) vs O(N·Q). Use for: Lesson 5.
- [Sean Prashad — Leetcode Patterns](https://seanprashad.com/leetcode-patterns/)
  Problem list tagged by pattern, with a "when to use" cheat panel. Use for:
  picking practice problems once a pattern is learned.
- [Competitive Programmer's Handbook — Antti Laaksonen (free PDF)](https://cses.fi/book/book.pdf)
  §8.1 "Two pointers method", §8.2 "Sliding window". Rigorous CS grounding if a
  lesson's intuition needs backing up. Deeper than we need day-to-day.

## Wisdom (Communities)

- [r/leetcode](https://www.reddit.com/r/leetcode/)
  Large, active. Use for: "is my approach idiomatic?", pattern-recognition
  struggles, interview debriefs.
- [LeetCode Discuss — per-problem solution threads](https://leetcode.com/discuss/)
  Under each problem. Use for: comparing your solution against the top-voted
  pattern solution right after you solve it.
- [NeetCode Discord](https://neetcode.io/) (invite linked in site footer / videos)
  Use for: quick "which pattern is this?" questions.

## Gaps

- No single source ties these patterns to the NamasteDSA problem set
  specifically — the teacher bridges that by working the user's own `.js` files.
