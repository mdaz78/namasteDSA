/**
 * LeetCode 560: Subarray Sum Equals K
 * https://leetcode.com/problems/subarray-sum-equals-k/
 *
 * Given an array of integers nums and an integer k, return the total number
 * of subarrays whose sum equals to k.
 *
 * A subarray is a contiguous non-empty sequence of elements within an array.
 *
 * Example 1:
 *   Input: nums = [1,1,1], k = 2
 *   Output: 2
 *
 * Example 2:
 *   Input: nums = [1,2,3], k = 3
 *   Output: 2
 *
 * Constraints:
 *   1 <= nums.length <= 2 * 10^4
 *   -1000 <= nums[i] <= 1000
 *   -10^7 <= k <= 10^7
 *
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */

var subarraySum = function (nums, k) {};

// tests:
const { test, summary } = require("../testUtils");

console.log("subarraySum: examples");
test(subarraySum, [[1, 1, 1], 2], 2);
test(subarraySum, [[1, 2, 3], 3], 2);

console.log("\nsubarraySum: edge cases");
test(subarraySum, [[1], 0], 0); // no match
test(subarraySum, [[1, -1, 0], 0], 3); // negatives and zero
test(subarraySum, [[0, 0, 0], 0], 6); // every subarray counts
test(subarraySum, [[3, 4, 7, 2, -3, 1, 4, 2], 7], 4); // overlapping matches
test(subarraySum, [[-1, -1, 1], 0], 1); // match starts after a negative

summary();
