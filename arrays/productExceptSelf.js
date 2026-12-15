/**
 * LeetCode 238: Product of Array Except Self
 * https://leetcode.com/problems/product-of-array-except-self/
 *
 * Given an integer array nums, return an array answer such that answer[i]
 * is equal to the product of all the elements of nums except nums[i].
 *
 * The product of any prefix or suffix of nums is guaranteed to fit in a
 * 32-bit integer.
 *
 * You must write an algorithm that runs in O(n) time and without using the
 * division operation.
 *
 * Example 1:
 *   Input: nums = [1,2,3,4]
 *   Output: [24,12,8,6]
 *
 * Example 2:
 *   Input: nums = [-1,1,0,-3,3]
 *   Output: [0,0,9,0,0]
 *
 * Constraints:
 *   2 <= nums.length <= 10^5
 *   -30 <= nums[i] <= 30
 *   The product of any prefix or suffix of nums is guaranteed to fit in a
 *   32-bit integer.
 *
 * Follow up: Can you solve the problem in O(1) extra space complexity? (The
 * output array does not count as extra space for space complexity analysis.)
 *
 * @param {number[]} nums
 * @return {number[]}
 */

var productExceptSelf = function (nums) {};

// tests:
const { test, summary } = require("../testUtils");

console.log("productExceptSelf: examples");
test(productExceptSelf, [[1, 2, 3, 4]], [24, 12, 8, 6]);
test(productExceptSelf, [[-1, 1, 0, -3, 3]], [0, 0, 9, 0, 0]);

console.log("\nproductExceptSelf: edge cases");
test(productExceptSelf, [[2, 3]], [3, 2]); // smallest input
test(productExceptSelf, [[1, 0, 3]], [0, 3, 0]); // one zero
test(productExceptSelf, [[0, 0]], [0, 0]); // two zeros make everything 0
test(productExceptSelf, [[-2, -3, 4]], [-12, -8, 6]); // negatives

summary();
