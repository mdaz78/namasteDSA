/**
 * LeetCode 80: Remove Duplicates from Sorted Array II
 * https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/
 *
 * Given an integer array nums sorted in non-decreasing order, remove some
 * duplicates in-place such that each unique element appears at most twice.
 * The relative order of the elements should be kept the same.
 *
 * Consider the number of unique elements of nums to be k, where each unique
 * element appears at most twice. After removing the duplicates, return k.
 *
 * The first k elements of nums should contain the final result. It does not
 * matter what you leave beyond the first k elements.
 *
 * Custom Judge:
 *   The judge will test your solution with the following code:
 *
 *   int[] nums = [...];         // Input array
 *   int[] expectedNums = [...]; // The expected answer with correct length
 *
 *   int k = removeDuplicatesII(nums); // Calls your implementation
 *
 *   assert k == expectedNums.length;
 *   for (int i = 0; i < k; i++) {
 *     assert nums[i] == expectedNums[i];
 *   }
 *
 *   If all assertions pass, then your solution will be accepted.
 *
 * Example 1:
 *   Input: nums = [1,1,1,2,2,3]
 *   Output: 5, nums = [1,1,2,2,3,_]
 *   Explanation: Your function should return k = 5, with the first five
 *                elements of nums being 1, 1, 2, 2, and 3 respectively.
 *                It does not matter what you leave beyond the returned k
 *                (hence they are underscores).
 *
 * Example 2:
 *   Input: nums = [0,0,1,1,1,1,2,3,3]
 *   Output: 7, nums = [0,0,1,1,2,3,3,_,_]
 *   Explanation: Your function should return k = 7, with the first seven
 *                elements of nums being 0, 0, 1, 1, 2, 3 and 3 respectively.
 *                It does not matter what you leave beyond the returned k
 *                (hence they are underscores).
 *
 * Constraints:
 *   1 <= nums.length <= 3 * 10^4
 *   -10^4 <= nums[i] <= 10^4
 *   nums is sorted in non-decreasing order.
 *
 * @param {number[]} nums
 * @return {number}
 */

var removeDuplicatesII = function (nums) {};

// tests:
const { test, summary, firstK } = require("../testUtils");

// check the first k elements of nums, where k is the returned value
console.log("removeDuplicatesII: examples");
test(removeDuplicatesII, [[1, 1, 1, 2, 2, 3]], [1, 1, 2, 2, 3], firstK);
test(removeDuplicatesII, [[0, 0, 1, 1, 1, 1, 2, 3, 3]], [0, 0, 1, 1, 2, 3, 3], firstK);

console.log("\nremoveDuplicatesII: edge cases");
test(removeDuplicatesII, [[1]], [1], firstK); // single element
test(removeDuplicatesII, [[1, 1]], [1, 1], firstK); // a pair is allowed
test(removeDuplicatesII, [[1, 1, 1, 1]], [1, 1], firstK); // all the same
test(removeDuplicatesII, [[1, 2, 3]], [1, 2, 3], firstK); // no duplicates

summary();
