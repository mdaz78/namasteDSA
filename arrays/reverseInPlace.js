/**
 * Reverse an Array in place
 */

const reverse = function (nums) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    [nums[left], nums[right]] = [nums[right], nums[left]];
    left += 1;
    right -= 1;
  }

  return nums;
};

// tests:
const { test, summary } = require("../testUtils");

console.log("reverse: examples");
test(reverse, [[5, 7, 2, 9]], [9, 2, 7, 5]);

console.log("\nreverse: edge cases");
test(reverse, [[]], []); // empty array
test(reverse, [[1]], [1]); // single element
test(reverse, [[1, 2]], [2, 1]); // two elements
test(reverse, [[1, 2, 3]], [3, 2, 1]); // odd length: middle stays

summary();
