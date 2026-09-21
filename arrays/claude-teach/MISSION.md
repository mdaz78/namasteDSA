# Mission: Array Patterns for Coding Interviews

## Why

In a coding interview I want to read an array problem and, within the first
couple of minutes, recognise which pattern it wants — two pointers, sliding
window, prefix sums — then code the standard shape cleanly and explain out loud
why it works. Right now every array problem feels new; I want a small toolbox I
reach for on reflex.

## Success looks like

- Given a fresh array problem, I can name the pattern it fits and say the clue
  that told me ("it's sorted and asks for a pair" → opposite-ends two pointers).
- I can write each pattern's standard template from memory, correctly, first try.
- I can explain why the pattern is O(n) instead of the O(n²) brute force.
- I can handle the corner cases each pattern trips on (empty array, one element,
  all-equal, window larger than the array).

## Constraints

- Learning through the NamasteDSA course (Akshay Saini), in JavaScript. Use JS
  everywhere.
- Complete beginner with these patterns: has solved `removeDuplicates` and
  `removeElement` by following along, but could not re-derive the pattern on a
  new problem.
- Wants it **as easy as possible** — plain language, lots of pictures, one small
  win per lesson, no jargon dumps.
- Already comfortable deriving Big-O (see the sister course
  `../../timeAndSpaceComplextiy/`).

## Out of scope (for now)

- Linked-list versions of these patterns (Floyd's cycle detection on lists) —
  revisit when the course reaches linked lists.
- Binary search as its own pattern — related but a separate track.
- Two-dimensional / matrix patterns.
- Monotonic stack / deque-based sliding window maximum — after the four core
  patterns are solid.
