/**
 * Tiny test harness shared by every problem file.
 *
 * Usage (at the bottom of a problem file):
 *
 *   const { test, summary } = require("../testUtils");
 *
 *   console.log("maxProfit: examples");
 *   test(maxProfit, [[7, 1, 5, 3, 6, 4]], 5);
 *   summary();
 *
 * test(fn, args, expected, getActual?)
 *   fn        - the function under test
 *   args      - array of arguments to call fn with (deep-copied first, so a
 *               test never leaks mutations into another test)
 *   expected  - the value to compare against (arrays are compared deeply)
 *   getActual - optional (result, args) => value. Use it when the answer is
 *               not the return value, e.g. an in-place change to an argument.
 *               See the helpers exported below.
 */

function show(val) {
  if (val === 0 && 1 / val === -Infinity) return "-0";
  if (typeof val === "string") return JSON.stringify(val);
  if (Array.isArray(val)) return `[${val.map(show).join(", ")}]`;
  return String(val);
}

function isEqual(a, b) {
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((item, i) => isEqual(item, b[i]));
  }
  return a === b;
}

let passed = 0;
let failed = 0;

function test(fn, args, expected, getActual = (result) => result) {
  const label = `${fn.name}(${args.map(show).join(", ")})`;
  const input = structuredClone(args);
  let actual;
  try {
    actual = getActual(fn(...input), input);
  } catch (err) {
    failed++;
    console.log(
      `  ❌ ${label} -> threw ${err.name}: ${err.message}, expected ${show(expected)}`,
    );
    return;
  }
  if (isEqual(actual, expected)) {
    passed++;
    console.log(`  ✅ ${label} -> ${show(actual)}`);
  } else {
    failed++;
    console.log(
      `  ❌ ${label} -> got ${show(actual)}, expected ${show(expected)}`,
    );
  }
}

function summary() {
  console.log(`\n${passed} passed, ${failed} failed`);
  if (failed > 0) process.exitCode = 1;
}

// --- getActual helpers ------------------------------------------------------

// The function returns nothing and changes its first argument in place.
const firstArg = (_result, args) => args[0];

// The function returns k and leaves the answer in the first k slots of its
// first argument. Slots past the end of the array show up as undefined, so a
// wrong k still fails.
const firstK = (k, args) =>
  typeof k === "number" ? Array.from({ length: k }, (_, i) => args[0][i]) : k;

// Like firstK, but the order of the first k elements does not matter.
const firstKSorted = (k, args) => {
  const kept = firstK(k, args);
  return Array.isArray(kept) ? kept.sort((a, b) => a - b) : kept;
};

module.exports = { test, summary, show, firstArg, firstK, firstKSorted };
