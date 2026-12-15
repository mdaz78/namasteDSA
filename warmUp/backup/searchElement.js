/**
 * Write a function that searches for an element in an array and returns the index,
 * if the element is not present then just return -1
 */

function searchElement(arr, element) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === element) {
      return i;
    }
  }

  return -1;
}

// tests:
const { test, summary } = require("../../testUtils");

console.log("searchElement: examples");
test(searchElement, [[1, 2, 3, 4, 5], 3], 2); // element in the middle
test(searchElement, [[1, 2, 3, 4, 5], 1], 0); // element at the start
test(searchElement, [[1, 2, 3, 4, 5], 5], 4); // element at the end
test(searchElement, [[1, 2, 3, 4, 5], 9], -1); // element not present

console.log("\nsearchElement: edge cases");
test(searchElement, [[], 1], -1); // empty array
test(searchElement, [[7], 7], 0); // single element, found
test(searchElement, [[7], 1], -1); // single element, not found
test(searchElement, [[1, 2, 2, 3], 2], 1); // duplicates: first index
test(searchElement, [[-3, -2, -1, 0], -1], 2); // negative numbers
test(searchElement, [["a", "b", "c"], "c"], 2); // works with strings too

summary();
