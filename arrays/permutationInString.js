/**
 * LeetCode 567: Permutation in String
 * https://leetcode.com/problems/permutation-in-string/
 *
 * Given two strings s1 and s2, return true if s2 contains a permutation of
 * s1, or false otherwise.
 *
 * In other words, return true if one of s1's permutations is the substring
 * of s2.
 *
 * Example 1:
 *   Input: s1 = "ab", s2 = "eidbaooo"
 *   Output: true
 *   Explanation: s2 contains one permutation of s1 ("ba").
 *
 * Example 2:
 *   Input: s1 = "ab", s2 = "eidboaoo"
 *   Output: false
 *
 * Constraints:
 *   1 <= s1.length, s2.length <= 10^4
 *   s1 and s2 consist of lowercase English letters.
 *
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */

var checkInclusion = function (s1, s2) {};

// tests:
const { test, summary } = require("../testUtils");

console.log("checkInclusion: should be true:");
test(checkInclusion, ["ab", "eidbaooo"], true);
test(checkInclusion, ["a", "a"], true); // same single letter
test(checkInclusion, ["adc", "dcda"], true); // permutation at the end
test(checkInclusion, ["abc", "bbbca"], true); // window right after duplicates

console.log("\ncheckInclusion: should be false:");
test(checkInclusion, ["ab", "eidboaoo"], false);
test(checkInclusion, ["abc", "ab"], false); // s1 longer than s2
test(checkInclusion, ["hello", "ooolleoooleh"], false); // letters there but not together
test(checkInclusion, ["aab", "abcab"], false); // right letters, wrong counts

summary();
