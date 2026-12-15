/**
 * LeetCode 11: Container With Most Water
 * https://leetcode.com/problems/container-with-most-water/
 *
 * You are given an integer array height of length n. There are n vertical
 * lines drawn such that the two endpoints of the ith line are (i, 0) and
 * (i, height[i]).
 *
 * Find two lines that together with the x-axis form a container, such that
 * the container contains the most water.
 *
 * Return the maximum amount of water a container can store.
 *
 * Notice that you may not slant the container.
 *
 * Example 1:
 *   Input: height = [1,8,6,2,5,4,8,3,7]
 *   Output: 49
 *   Explanation: The above vertical lines are represented by array
 *                [1,8,6,2,5,4,8,3,7]. In this case, the max area of water (blue
 *                section) the container can contain is 49, using the lines at
 *                index 1 and index 8: min(8, 7) * (8 - 1) = 49.
 *
 * Example 2:
 *   Input: height = [1,1]
 *   Output: 1
 *
 * Constraints:
 *   n == height.length
 *   2 <= n <= 10^5
 *   0 <= height[i] <= 10^4
 *
 * @param {number[]} height
 * @return {number}
 */

var maxArea = function (height) {};

// tests:
const { test, summary } = require("../testUtils");

console.log("maxArea: examples");
test(maxArea, [[1, 8, 6, 2, 5, 4, 8, 3, 7]], 49);
test(maxArea, [[1, 1]], 1);

console.log("\nmaxArea: edge cases");
test(maxArea, [[0, 0]], 0); // all walls have height 0
test(maxArea, [[4, 3, 2, 1, 4]], 16); // the two outer walls win
test(maxArea, [[1, 2, 1]], 2); // widest pair beats the tall middle wall
test(maxArea, [[1, 2, 4, 3]], 4); // best pair is not at either end
test(maxArea, [[2, 3, 10, 5, 7, 8, 9]], 36); // tall walls in the middle

summary();
