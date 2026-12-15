# Notes

## Teaching preferences (from the user)

- **Mission**: coding interviews — recognise the array pattern fast, code the
  template from memory, explain why it beats brute force.
- **Level**: complete beginner with patterns. Solved `removeDuplicates` /
  `removeElement` by following along; cannot yet re-derive a pattern on a fresh
  problem.
- **"As easy as possible"** — this is a hard constraint, and it was under-applied
  in Lesson 2's first draft: it jumped straight to the code-level condition
  (`nums[read] > nums[write]`) without ever saying in plain words what "keep"
  means. User feedback 2026-09-11: "the explanations are too hard to understand."
  Fix going forward: always define a new piece of jargon in one plain sentence
  *before* showing the code that implements it — ideally as a yes/no question or
  a tiny table trace on a throwaway example — THEN connect it to the real
  problem's code. Short sentences throughout, plain language, no jargon dumps.
  Every lesson: one picture per idea, one worked example stepped through, one
  small win. Introduce at most one new term.
- **2026-09-11, second pass:** user still couldn't follow read/write pointers
  after the first simplification. Went further: dropped code and indices
  entirely for the opening picture and used a physical analogy instead
  (Scanner = read, walks every box and asks one yes/no question; Collector =
  write, only moves when handed a keeper). Added an explicit "why doesn't
  overwriting destroy data" callout, because that's the part that's genuinely
  counterintuitive (write can never get ahead of read, so it only ever
  overwrites cells read has already rejected). Only reintroduce code/indices
  *after* the physical picture is established. Watch for whether this lands —
  if not, the next fallback is animating it live rather than static frames.
- Already fluent in Big-O derivation (sister course `../../timeAndSpaceComplextiy/`).
  Safe to say "O(n)" without re-teaching it.
- Language is **JavaScript** (NamasteDSA course). JS in every code sample.
- Has real solved files in `../`: `removeDuplicates.js`, `removeElement.js` —
  work these as examples where they fit.

## Scope (confirmed with user, 2026-09-10)

Four patterns, in this order:
1. Opposite-ends two pointers
2. Same-direction two pointers (read / write)
3. Sliding window (fixed, then variable)
4. Prefix sums & running state

## Workspace conventions

- Lessons: `lessons/NNNN-slug.html`, self-contained, link `../assets/lesson.css`,
  `../assets/quiz.js`, `../assets/array-viz.js`.
- Reference docs: `reference/*.html`, print-friendly, revisitable.
- Reusable components live in `assets/`. Before building a lesson, read `assets/`
  and reuse. Never inline-code something a second lesson would duplicate.
- Every lesson: one win, a primary source link, a "ask your teacher" reminder,
  links to the glossary and the cheat sheet.
- **Everything the user reads is HTML.** `.md` steering files stay the source of
  truth; each has a styled HTML mirror the user actually opens:
  - `index.html` ← hub (mirrors README + mission "why")
  - `reference/glossary.html` ← GLOSSARY.md
  - `reference/resources.html` ← RESOURCES.md
  When you edit a `.md`, update its HTML mirror in the same pass. Cross-links in
  lessons/reference always point at `.html`.
- Quiz answers: keep every option the same word count (and near-identical char
  count) so formatting leaks no clue.

## Session log

- 2026-09-10: Workspace created inside the NamasteDSA repo at
  `arrays/claude-teach/`. Mission set (interviews), scope confirmed (4 patterns).
  Built shared assets: `lesson.css`, `quiz.js`, `array-viz.js` (array + pointer
  diagram component). Delivered Lesson 0001 — opposite-ends two pointers, worked
  example is reverse-in-place, interview payoff is two-sum on a sorted array.
  Glossary seeded with 5 terms.
- 2026-09-11: Retrieval check on Lesson 1 — solved `twoSumSorted` from memory
  unprompted (LR-0002). Pointer mechanics fully correct; one slip returning
  values instead of 1-indexed positions (contract, not pattern, error). Ready
  for Lesson 0002 (same-direction read/write pointers), working the user's own
  `removeDuplicates.js`.
- 2026-09-11: Delivered Lesson 0002 (same-direction read/write pointers) —
  decoded the user's own `removeDuplicates.js` line by line (`k` = write,
  `i` = read), gave the general template, pointed them at `removeElement.js`
  (already has the problem statement from an earlier request) as the practice
  exercise. Glossary +3 terms (same-direction two pointers, read pointer, write
  pointer). Cheat sheet row 2 filled in. Next: check their `removeElement.js`
  attempt when they share it, then Lesson 0003 (sliding window).
- 2026-09-11: User said Lesson 2's explanations were too hard to follow —
  specifically the "keep" concept. Rewrote: added a "What 'keep' actually
  means" mini-section up front (plain yes/no framing + a throwaway
  keep-positive-numbers trace) before any code-level condition, and simplified
  prose throughout the lesson (shorter sentences, "keep question" instead of
  "keep rule" everywhere).
- 2026-09-11: User said they still couldn't understand read/write pointers.
  Rebuilt section 1 from scratch around a physical Scanner/Collector analogy
  (no code, no indices, until the mechanism is established), with an
  ALWAYS/ONLY-IF-YES rule box and an explicit callout addressing the
  "doesn't overwriting destroy data?" worry. Promoted Scanner/Collector as
  nicknames in GLOSSARY.md. See teaching-preferences note above — check next
  session whether this version landed.
- 2026-09-11: User asked why the keep rule isn't `nums[read] === nums[read+1]`
  (compare to the next raw element) instead of `nums[read] > nums[write]`
  (LR-0003). Good hypothesis, real bug (out-of-bounds on the last index, only
  papered over by JS's `undefined !== x` quirk) plus a conceptual mismatch
  (asks "duplicate next to this?" instead of "already saved this?"). Added a
  callout to Lesson 2 addressing it directly, since it's a natural instinct
  other learners would hit too.
- 2026-09-21: User asked to restart the lessons from the beginning (LR-0004).
  Kept all lesson files; reset only the progress markers (hub roadmap,
  workspace README). Lesson 1 upgraded with a plain "one rule" box and a
  "why is it safe to throw a number away?" callout. Restart protocol: retrieval
  first (ask the user to predict before showing), confirm in chat before moving
  on. Lesson 2 comes back after Lesson 1 is solid — lead with what `write`
  means, and use their `moveZeroes` `write = read` trace as the worked example.
  Practice files added in `arrays/` earlier: `moveZeroes.js`,
  `removeDuplicatesII.js`, `sortArrayByParity.js` (user's `removeElement.js`
  is now correct; `moveZeroes.js` still has `write = read`).
- 2026-09-21: User said Lesson 2 was done and asked for Lesson 3 (LR-0005).
  Delivered Lesson 0003 (fixed-size sliding window: picture-first frame of k
  boxes, newcomer/leaver, ALWAYS/step rule box, "why right - k" callout, trace
  on [2,1,5,1,3,2] k=3 verified in Node, corner cases incl. all-negatives).
  Split the old "sliding window" step: fixed size = Lesson 3, variable size =
  Lesson 4, prefix sums = Lesson 5. Practice: `arrays/maxAverageSubarray.js`
  (LeetCode 643, statement verified against sources). Glossary +1 (sliding
  window). Read/write still unverified: `moveZeroes.js` still has `write = read`.
  Also fixed a quiz flaw: every correct answer in Lessons 1-2 was option 1,
  which leaks the answer. Rotated options; vary the correct position in every
  new quiz.
- 2026-09-21: User's `maxAverageSubarray.js` checked: logic right, `sums`/`sum`
  typo (LR-0006). Gave the optimised version (track best sum, divide once).
  User then asked for the next lesson, and for all remaining lessons at once.
  Delivered Lesson 0004 (variable-size sliding window: elastic frame, STRETCH /
  TOO HEAVY? / NOTE rule box, `while` vs `if`, why nested-but-O(n), why a
  sum-based rule needs positive numbers — counterexample [1,4,1,-4,4] limit 4
  verified in Node) and Lesson 0005 (prefix sums: mile markers, leading zero,
  `prefix[right+1] - prefix[left]`, O(n+q), works with negatives; every range of
  the example checked against brute force). Course scope (5 lessons) is now
  complete. Practice files added: `maxConsecutiveOnesIII.js` (1004),
  `minSubArrayLen.js` (209), `rangeSumQuery.js` (303), `findPivotIndex.js`
  (724); statements verified against doocs/leetcode READMEs. Glossary now covers
  sliding window (fixed + variable) and prefix sum; cheat sheet has all five
  sections; resources gained Grokking (variable window) and USACO Guide (prefix
  sums). Quiz answer positions varied (L4 [2,3,0], L5 [3,1,2]).
  Open items: `moveZeroes.js` still has `write = read`; `sortArrayByParity.js`
  and `removeDuplicatesII.js` untouched. Next session: mixed "name the pattern"
  round, spaced re-quiz of Lesson 2, then fix moveZeroes together.
  Process slip to avoid: I once used a throwaway regex substitution that
  overwrote a real line in the cheat sheet (repaired). Make edits with exact,
  intended replacements only.
- 2026-09-22: Added 10 extra practice problems (2 per pattern), picked for
  company-interview frequency (Amazon, Meta, Google, Microsoft, Bloomberg —
  verified via search, not memory): 11 Container With Most Water, 15 3Sum
  (pattern 1); 88 Merge Sorted Array, 443 String Compression (pattern 2);
  567 Permutation in String, 1456 Max Vowels in a Substring (pattern 3);
  3 Longest Substring Without Repeating Characters, 76 Minimum Window
  Substring (pattern 4); 560 Subarray Sum Equals K, 238 Product of Array
  Except Self (pattern 5). Same stub format as existing files: statement +
  LeetCode link in header, no solution. Flagged in the course README that 560
  and 76 don't fit the plain Lesson 4/5 templates as-is (negative numbers /
  need a hash map of prefix-sum counts) — worth a note if the user starts
  those two before Lesson 4/5 fluency is solid. Both READMEs updated.
