# Starting point: complete beginner with array patterns, interview-motivated

Established at workspace creation (2026-09-10) from a scoping Q&A.

The user is learning array patterns to **crack coding interviews** — specifically
to recognise which pattern a problem wants within the first minutes and code the
template from memory. They are a **complete beginner** with the patterns
themselves: they have solved `removeDuplicates.js` and `removeElement.js` by
following the NamasteDSA course, but cannot yet re-derive the pattern when they
see a new problem. Pattern *recognition* is the real gap, not syntax.

They already completed the sister Big-O course and can derive time/space
complexity reliably, so lessons can lean on "this is O(n) vs the O(n²) brute
force" without re-teaching Big-O.

Hard constraint: **"as easy as possible."** Keep working memory load minimal —
one new idea per lesson, one picture per idea, one worked example.

## Implications

- Teach in the confirmed order: opposite-ends two pointers → same-direction
  read/write → sliding window → prefix sums.
- Every lesson ends on a *trigger* (the phrase that signals the pattern), because
  recognition is the mission.
- Use the user's own solved `.js` files as worked examples wherever they fit.
- Don't interleave patterns until at least two are individually solid.
