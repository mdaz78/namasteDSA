/**
 * LeetCode 905: Sort Array By Parity
 * https://leetcode.com/problems/sort-array-by-parity/
 *
 * Given an integer array nums, move all the even integers at the beginning
 * of the array followed by all the odd integers.
 *
 * Return any array that satisfies this condition.
 *
 * Example 1:
 *   Input: nums = [3,1,2,4]
 *   Output: [2,4,3,1]
 *   Explanation: The outputs [4,2,3,1], [2,4,1,3], and [4,2,1,3] would also
 *                be accepted.
 *
 * Example 2:
 *   Input: nums = [0]
 *   Output: [0]
 *
 * Constraints:
 *   1 <= nums.length <= 5000
 *   0 <= nums[i] <= 5000
 *
 * @param {number[]} nums
 * @return {number[]}
 */

var sortArrayByParity = function (nums) {};

// tests:
const { test, summary } = require("../testUtils");

// Any order inside the even block and the odd block is accepted, so sort
// each block before comparing. Expected values list the sorted evens, then
// the sorted odds.
function sortEachBlock(result) {
  if (!Array.isArray(result)) return result;
  const firstOdd = result.findIndex((n) => n % 2 !== 0);
  const split = firstOdd === -1 ? result.length : firstOdd;
  const byValue = (a, b) => a - b;
  return [
    ...result.slice(0, split).sort(byValue),
    ...result.slice(split).sort(byValue),
  ];
}

console.log("sortArrayByParity: examples");
test(sortArrayByParity, [[3, 1, 2, 4]], [2, 4, 1, 3], sortEachBlock);
test(sortArrayByParity, [[0]], [0], sortEachBlock);

console.log("\nsortArrayByParity: edge cases");
test(sortArrayByParity, [[1]], [1], sortEachBlock); // single odd
test(sortArrayByParity, [[2, 4, 6]], [2, 4, 6], sortEachBlock); // all even
test(sortArrayByParity, [[1, 3, 5]], [1, 3, 5], sortEachBlock); // all odd
test(sortArrayByParity, [[1, 2, 3, 4, 5, 6]], [2, 4, 6, 1, 3, 5], sortEachBlock); // alternating

summary();
