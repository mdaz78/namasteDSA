# Restart requested (2026-09-21): opposite-ends solid, read/write not yet

The user asked to restart the lessons from the beginning. Evidence behind it:

- **Opposite-ends two pointers: solid.** Wrote `twoSumSorted` from memory
  (LR-0002) and fixed the `reverseInPlace` loop-condition bug once shown.
- **Read/write pointers: not solid.** Needed Lesson 2 rewritten twice, and their
  `moveZeroes` attempt used `write = read` (a teleport) instead of `write += 1`
  — the same "write moves one step, only on a keep" idea the lesson centres on.
  They did get `removeElement` right afterwards, so understanding is partial:
  the copy-and-step shape works when it's a plain overwrite, but breaks when
  they have to reason about what `write` *means* (the gap to `read` = zeros
  skipped so far).

## Implications

- Restart from Lesson 1 as asked, but keep the files — the lessons are
  reference material, not something to delete. Only progress markers were reset.
- Lesson 1 upgraded to the Lesson 2 standard: a plain "one rule" box and a
  "why is it safe to throw a number away?" callout.
- Retrieval first: open each lesson by asking the user to predict/explain before
  showing the answer, and confirm in chat before moving to the next lesson.
- When Lesson 2 comes round again, lead with what `write` *means* (the next open
  slot; the gap to `read` counts what was skipped), and use their own
  `moveZeroes` `write = read` trace as the worked "what goes wrong" example.
