// Write a function that returns the count of digits in a number
function countDigits(n) {
  if (n === 0) return 1;

  let digits = 0;

  n = Math.abs(n);

  while (n > 0) {
    n = Math.floor(n / 10);
    digits += 1;
  }

  return digits;
}

// tests:
const { test, summary } = require("../../testUtils");

console.log("countDigits: examples");
test(countDigits, [10], 2);
test(countDigits, [999], 3);
test(countDigits, [1000], 4);
test(countDigits, [99999], 5);
test(countDigits, [1000000], 7);

console.log("\ncountDigits: edge cases");
test(countDigits, [0], 1); // zero has one digit
test(countDigits, [5], 1); // single digit
test(countDigits, [-123], 3); // the minus sign is not a digit

summary();
