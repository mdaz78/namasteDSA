/**
 * LeetCode 167: Two Sum II - Input Array Is Sorted
 * https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/
 *
 * Given a 1-indexed array of integers numbers that is already sorted in
 * non-decreasing order, find two numbers such that they add up to a specific
 * target number. Let these two numbers be numbers[index1] and numbers[index2]
 * where 1 <= index1 < index2 <= numbers.length.
 *
 * Return the indices of the two numbers, index1 and index2, added by one as an
 * integer array [index1, index2] of length 2.
 *
 * The tests are generated such that there is exactly one solution. You may not
 * use the same element twice.
 *
 * Your solution must use only constant extra space.
 *
 * Example 1:
 *   Input: numbers = [2,7,11,15], target = 9
 *   Output: [1,2]
 *   Explanation: The sum of 2 and 7 is 9. Therefore, index1 = 1, index2 = 2.
 *                We return [1, 2].
 *
 * Example 2:
 *   Input: numbers = [2,3,4], target = 6
 *   Output: [1,3]
 *   Explanation: The sum of 2 and 4 is 6. Therefore index1 = 1, index2 = 3.
 *                We return [1, 3].
 *
 * Example 3:
 *   Input: numbers = [-1,0], target = -1
 *   Output: [1,2]
 *   Explanation: The sum of -1 and 0 is -1. Therefore index1 = 1, index2 = 2.
 *                We return [1, 2].
 *
 * Constraints:
 *   2 <= numbers.length <= 3 * 10^4
 *   -1000 <= numbers[i] <= 1000
 *   numbers is sorted in non-decreasing order.
 *   -1000 <= target <= 1000
 *   The tests are generated such that there is exactly one solution.
 *
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */

var twoSumSorted = function (numbers, target) {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    let sum = numbers[left] + numbers[right];

    if (sum < target) {
      left += 1;
    } else if (sum > target) {
      right -= 1;
    } else {
      return [left + 1, right + 1];
    }
  }

  return [];
};

// Example 1 from the prompt
console.log(twoSumSorted([2, 7, 11, 15], 9)); // expected [1, 2]

// Example 2 from the prompt
console.log(twoSumSorted([2, 3, 4], 6)); // expected [1, 3]

// Example 3 from the prompt — negative numbers
console.log(twoSumSorted([-1, 0], -1)); // expected [1, 2]

// Original scratch case
console.log(twoSumSorted([1, 3, 4, 6, 8, 11], 10)); // expected [3, 4]

// Corner case: smallest possible array (length 2)
console.log(twoSumSorted([1, 2], 3)); // expected [1, 2]

// Corner case: pair is a duplicate value
console.log(twoSumSorted([3, 3], 6)); // expected [1, 2]

// Corner case: answer sits in the middle, not at either end
console.log(twoSumSorted([-3, -1, 0, 2, 5], 1)); // expected [2, 4]

// Corner case: target only reachable using the two smallest numbers
console.log(twoSumSorted([1, 2, 3, 4, 5], 3)); // expected [1, 2]

// Corner case: target only reachable using the two largest numbers
console.log(twoSumSorted([1, 2, 3, 4, 5], 9)); // expected [4, 5]
