/**
 * LeetCode 643: Maximum Average Subarray I
 * https://leetcode.com/problems/maximum-average-subarray-i/
 *
 * You are given an integer array nums consisting of n elements, and an
 * integer k.
 *
 * Find a contiguous subarray whose length is equal to k that has the maximum
 * average value and return this value. Any answer with a calculation error
 * less than 10^-5 will be accepted.
 *
 * Example 1:
 *   Input: nums = [1,12,-5,-6,50,3], k = 4
 *   Output: 12.75000
 *   Explanation: Maximum average is (12 - 5 - 6 + 50) / 4 = 51 / 4 = 12.75
 *
 * Example 2:
 *   Input: nums = [5], k = 1
 *   Output: 5.00000
 *
 * Constraints:
 *   n == nums.length
 *   1 <= k <= n <= 10^5
 *   -10^4 <= nums[i] <= 10^4
 *
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */

var findMaxAverage = function (nums, k) {
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i];

  let best = sum;
  for (let right = k; right < nums.length; right++) {
    sum += nums[right] - nums[right - k];
    if (sum > best) best = sum;
  }

  return best / k;
};

// tests:
const { test, summary } = require("../testUtils");

console.log("findMaxAverage: examples");
test(findMaxAverage, [[1, 12, -5, -6, 50, 3], 4], 12.75);
test(findMaxAverage, [[5], 1], 5);

console.log("\nfindMaxAverage: edge cases");
test(findMaxAverage, [[-1], 1], -1); // single negative number
test(findMaxAverage, [[-1, -2, -3, -4], 2], -1.5); // all negatives
test(findMaxAverage, [[0, 4, 0, 3, 2], 1], 4); // k = 1 is just the max
test(findMaxAverage, [[4, 2, 1, 3, 3], 5], 2.6); // k = n is the whole array
test(findMaxAverage, [[4, 2, 1, 3, 3], 2], 3); // best window at the start (ties)

summary();
