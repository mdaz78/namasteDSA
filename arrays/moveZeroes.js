/**
 * LeetCode 283: Move Zeroes
 * https://leetcode.com/problems/move-zeroes/
 *
 * Given an integer array nums, move all 0's to the end of it while
 * maintaining the relative order of the non-zero elements.
 *
 * Note that you must do this in-place without making a copy of the array.
 *
 * Example 1:
 *   Input: nums = [0,1,0,3,12]
 *   Output: [1,3,12,0,0]
 *
 * Example 2:
 *   Input: nums = [0]
 *   Output: [0]
 *
 * Constraints:
 *   1 <= nums.length <= 10^4
 *   -2^31 <= nums[i] <= 2^31 - 1
 *
 * Follow up: Could you minimize the total number of operations done?
 *
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */

var moveZeroes = function (nums) {};

// tests:
const { test, summary, firstArg } = require("../testUtils");

// moveZeroes returns nothing, so check nums after the call
console.log("moveZeroes: examples");
test(moveZeroes, [[0, 1, 0, 3, 12]], [1, 3, 12, 0, 0], firstArg);
test(moveZeroes, [[0]], [0], firstArg);

console.log("\nmoveZeroes: edge cases");
test(moveZeroes, [[1, 2, 3]], [1, 2, 3], firstArg); // no zeros
test(moveZeroes, [[0, 0, 1]], [1, 0, 0], firstArg); // zeros at the start
test(moveZeroes, [[1, 0]], [1, 0], firstArg); // already in place
test(moveZeroes, [[-1, 0, -2, 0]], [-1, -2, 0, 0], firstArg); // negatives keep their order

summary();
