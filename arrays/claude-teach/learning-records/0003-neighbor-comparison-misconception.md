# Corrected: comparing to the next element vs. comparing to write

The user proposed the keep rule `nums[read] === nums[read + 1]` for
`removeDuplicates` — comparing each element to its raw neighbor in the original
array. Reasonable instinct (that's how a human describes "duplicate" in
English), but it has a real bug (out-of-bounds on the last index, papered over
in JS only by `undefined !== x` being `true`) and, more importantly, answers
the wrong question: "is there a duplicate next to this one?" instead of "have I
already saved this value?" — which is what `nums[write]` directly tracks.

Corrected via a side-by-side explanation + a real Node run showing the
`undefined` coercion accident. Now baked into Lesson 2 as a callout, since it's
a natural place for any learner following the same instinct to trip.

## Implications

- The user is actively hypothesising alternative correctness conditions, not
  just pattern-matching template code — good sign for the mission (pattern
  *recognition*, not memorisation). Keep posing "why not X instead?" style
  checks rather than only forward-teaching.
- Likely to resurface in sliding window / prefix sums: the same instinct
  ("compare neighbors") will come up again there in a form that's sometimes
  correct (e.g. window boundaries) and sometimes not. Flag the general
  principle when it's relevant: prefer comparing against *what you've already
  computed* over peeking at *what you haven't processed yet*.
