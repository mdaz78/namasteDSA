# Lesson 1 retrieval check: solved from memory, one contract slip

Evidence: 2026-09-11, the user wrote a full `twoSumSorted` solution in
`arrays/twoSumSorted.js` from memory, without reopening Lesson 1. The
opposite-ends two-pointer template — pointer setup, `while (left < right)`,
the `sum < target` / `sum > target` branching — was entirely correct on the
first attempt.

One mistake: returned `[numbers[left], numbers[right]]` (the values) instead
of `[left + 1, right + 1]` (1-indexed positions), missing the problem's actual
return contract. Not a pattern misunderstanding — a "re-read the Output before
returning" slip.

## Implications

- The opposite-ends two-pointer *mechanics* are solid. Safe to move to Lesson 2
  without re-teaching Lesson 1's core loop.
- Worth a light callback in a later lesson: LeetCode problems isomorphic to a
  known pattern can still trip you up on the return contract (indices vs.
  values, 0- vs 1-indexed). Don't need a full lesson on this — a one-line
  reminder next time it's relevant is enough.
