/**
 * Find the second largest number in an array
 */

const secondLargest = (arr) => {
  let largestNumber = -Infinity;
  let secondLargestNumber = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largestNumber) {
      secondLargestNumber = largestNumber;
      largestNumber = arr[i];
    } else if (arr[i] > secondLargestNumber) {
      secondLargestNumber = arr[i];
    }
  }

  return secondLargestNumber;
};

// tests:
const { test, summary } = require("../../testUtils");

console.log("secondLargest: examples");
test(secondLargest, [[1, 2, 3, 4, 5]], 4);
test(secondLargest, [[10, 20, 5, 15]], 15);
test(secondLargest, [[-5, -2, -10, -1]], -2);
test(secondLargest, [[100, 50]], 50);
test(secondLargest, [[3, 1, 4, 1, 5, 9, 2, 6]], 6);
test(secondLargest, [[0, -5, 10, 3]], 3);
test(secondLargest, [[42, 42, 42, 42]], 42);
test(secondLargest, [[-100, -50, -75]], -75);
test(secondLargest, [[5, 3, 8, 3, 2]], 5);
test(secondLargest, [[1, 1, 1, 2]], 1);

console.log("\nsecondLargest: edge cases");
test(secondLargest, [[]], -Infinity); // empty array
test(secondLargest, [[7]], -Infinity); // single element
test(secondLargest, [[2, 2]], 2); // two equal elements
test(secondLargest, [[-Infinity, 5]], -Infinity); // -Infinity as an actual element
test(secondLargest, [[0, 0, 0]], 0); // all zeros

summary();
