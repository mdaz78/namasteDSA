/**
 * Write a function that returns the numbers of negative numbers in an array
 */

const countNegatives = (arr) => {
  let countOfNegativeNumbers = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < 0) {
      countOfNegativeNumbers += 1;
    }
  }

  return countOfNegativeNumbers;
};

// tests:
const { test, summary } = require("../../testUtils");

console.log("countNegatives: examples");
test(countNegatives, [[-1, -2, -3, -4, -5]], 5); // all negative
test(countNegatives, [[1, 2, 3, 4, 5]], 0); // no negatives
test(countNegatives, [[-1, 2, -3, 4, -5]], 3); // mixed positive and negative
test(countNegatives, [[-100, -1, 1, 100]], 2); // wide range

console.log("\ncountNegatives: edge cases");
test(countNegatives, [[]], 0); // empty array
test(countNegatives, [[-7]], 1); // single negative element
test(countNegatives, [[7]], 0); // single positive element
test(countNegatives, [[0]], 0); // zero is not negative
test(countNegatives, [[0, -1, -2]], 2); // with zero

summary();
