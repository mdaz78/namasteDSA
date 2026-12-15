/**
 * LeetCode 303: Range Sum Query - Immutable
 * https://leetcode.com/problems/range-sum-query-immutable/
 *
 * Given an integer array nums, handle multiple queries of the following type:
 *
 *   1. Calculate the sum of the elements of nums between indices left and
 *      right inclusive where left <= right.
 *
 * Implement the NumArray class:
 *
 *   - NumArray(int[] nums) Initializes the object with the integer array nums.
 *   - int sumRange(int left, int right) Returns the sum of the elements of nums
 *     between indices left and right inclusive (i.e. nums[left] + nums[left + 1]
 *     + ... + nums[right]).
 *
 * Example 1:
 *   Input:
 *     ["NumArray", "sumRange", "sumRange", "sumRange"]
 *     [[[-2, 0, 3, -5, 2, -1]], [0, 2], [2, 5], [0, 5]]
 *   Output:
 *     [null, 1, -1, -3]
 *   Explanation:
 *     NumArray numArray = new NumArray([-2, 0, 3, -5, 2, -1]);
 *     numArray.sumRange(0, 2); // return (-2) + 0 + 3 = 1
 *     numArray.sumRange(2, 5); // return 3 + (-5) + 2 + (-1) = -1
 *     numArray.sumRange(0, 5); // return (-2) + 0 + 3 + (-5) + 2 + (-1) = -3
 *
 * Constraints:
 *   1 <= nums.length <= 10^4
 *   -10^5 <= nums[i] <= 10^5
 *   0 <= left <= right < nums.length
 *   At most 10^4 calls will be made to sumRange.
 */

/**
 * @param {number[]} nums
 */
var NumArray = function (nums) {};

/**
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
NumArray.prototype.sumRange = function (left, right) {};

/**
 * Your NumArray object will be instantiated and called as such:
 * var obj = new NumArray(nums)
 * var param_1 = obj.sumRange(left,right)
 */

// tests:
const { test, summary } = require("../testUtils");

// Builds a NumArray from nums, then runs each [left, right] query on it.
function sumRanges(nums, queries) {
  const numArray = new NumArray(nums);
  return queries.map(([left, right]) => numArray.sumRange(left, right));
}

console.log("NumArray: examples");
test(sumRanges, [[-2, 0, 3, -5, 2, -1], [[0, 2], [2, 5], [0, 5]]], [1, -1, -3]);

console.log("\nNumArray: edge cases");
test(sumRanges, [[5], [[0, 0]]], [5]); // single element
test(sumRanges, [[1, 2, 3, 4], [[1, 1], [0, 3], [1, 2], [3, 3]]], [2, 10, 5, 4]); // single-index and full ranges
test(sumRanges, [[-1, -2, -3], [[0, 2], [1, 2]]], [-6, -5]); // all negatives

summary();
