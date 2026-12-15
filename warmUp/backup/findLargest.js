/**
 * Write a function that returns the largest number in an array
 */

const findLargest = (arr) => {
  if (arr.length === 0) {
    return -1;
  }

  if (arr.length === 1) {
    return arr[0];
  }

  let largestNum = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largestNum) {
      largestNum = arr[i];
    }
  }

  return largestNum;
};

const findLargestReduce = (arr) => {
  return arr.reduce(
    (largestNum, currentElement) => (currentElement > largestNum ? currentElement : largestNum),
    -Infinity,
  );
};

// tests:
const { test, summary } = require("../../testUtils");

for (const largestFn of [findLargest, findLargestReduce]) {
  console.log(`${largestFn.name}: examples`);
  test(largestFn, [[1, 2, 3, 4, 5]], 5);
  test(largestFn, [[10, 20, 5, 15]], 20);
  test(largestFn, [[-5, -2, -10, -1]], -1);
  test(largestFn, [[3, 1, 4, 1, 5, 9, 2, 6]], 9);
  test(largestFn, [[0, -5, 10, 3]], 10);
  test(largestFn, [[-100, -50, -75]], -50);

  console.log(`\n${largestFn.name}: edge cases`);
  test(largestFn, [[100]], 100); // single element
  test(largestFn, [[42, 42, 42, 42]], 42); // all the same
  console.log();
}

summary();
