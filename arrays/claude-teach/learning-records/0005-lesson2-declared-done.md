# Lesson 2 declared done (2026-09-21) — read/write still unverified

The user said they finished Lesson 2 and asked for Lesson 3. Practice evidence
at that moment: `removeElement.js` is correct (plain overwrite + `write += 1`);
`moveZeroes.js` still has `write = read`, the same teleport bug flagged earlier;
`removeDuplicatesII.js` and `sortArrayByParity.js` are untouched.

## Implications

- Lesson 3 (fixed sliding window) was chosen because it does not depend on a
  write pointer, so it can proceed while read/write is still shaky.
- Read/write is not yet confirmed. Come back with interleaved practice: have the
  user fix `moveZeroes` (`write += 1`) and attempt `sortArrayByParity` before
  the variable-size window.
