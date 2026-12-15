/**
 * LeetCode 1004: Max Consecutive Ones III
 * https://leetcode.com/problems/max-consecutive-ones-iii/
 *
 * Given a binary array nums and an integer k, return the maximum number of
 * consecutive 1's in the array if you can flip at most k 0's.
 *
 * Example 1:
 *   Input: nums = [1,1,1,0,0,0,1,1,1,1,0], k = 2
 *   Output: 6
 *   Explanation: [1,1,1,0,0,1,1,1,1,1,1]
 *                The two 0's in the middle-right were flipped to 1's.
 *                The longest run of consecutive 1's has length 6.
 *
 * Example 2:
 *   Input: nums = [0,0,1,1,0,0,1,1,1,0,1,1,0,0,0,1,1,1,1], k = 3
 *   Output: 10
 *   Explanation: [0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1]
 *                Three 0's were flipped to 1's, giving a run of length 10.
 *
 * Constraints:
 *   1 <= nums.length <= 10^5
 *   nums[i] is either 0 or 1.
 *   0 <= k <= nums.length
 *
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */

var longestOnes = function (nums, k) {};

// tests:
const { test, summary } = require("../testUtils");

console.log("longestOnes: examples");
test(longestOnes, [[1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2], 6);
test(longestOnes, [[0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1], 3], 10);

console.log("\nlongestOnes: edge cases");
test(longestOnes, [[0, 0, 0], 0], 0); // no ones, no flips
test(longestOnes, [[1, 1, 1], 0], 3); // all ones
test(longestOnes, [[0, 0, 0], 3], 3); // flip everything
test(longestOnes, [[1, 0, 1], 1], 3); // one flip joins two runs
test(longestOnes, [[0, 0, 1, 1, 1, 0, 0], 0], 3); // k = 0: longest run of ones

summary();
