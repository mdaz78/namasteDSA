# Fixed sliding window demonstrated (2026-09-21), with a typo slip

The user wrote `findMaxAverage` (LeetCode 643) correctly on the logic: filled
the first frame, then added the newcomer and subtracted `nums[right - k]`, and
started `best` from the first frame's average instead of 0 — the all-negatives
trap the lesson flagged. One slip: `sums` instead of `sum` on two lines, so it
threw a `ReferenceError` as written. They then asked for "the most optimised
version" (track the best sum, divide once at the end), which suggests an
interview-speed mindset.

## Implications

- Fixed-window mechanics are solid. Safe to build on them (Lesson 4 reuses the
  newcomer/leaver vocabulary).
- Recurring pattern across records: the *idea* is right, a small mechanical slip
  breaks it (LR-0002 return contract, `write = read`, `sums`). Keep nudging:
  run your own solution on the given example before saying it is done.
