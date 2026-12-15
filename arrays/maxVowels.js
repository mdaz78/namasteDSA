/**
 * LeetCode 1456: Maximum Number of Vowels in a Substring of Given Length
 * https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/
 *
 * Given a string s and an integer k, return the maximum number of vowel
 * letters in any substring of s with length k.
 *
 * Vowel letters in English are 'a', 'e', 'i', 'o', and 'u'.
 *
 * Example 1:
 *   Input: s = "abciiidef", k = 3
 *   Output: 3
 *   Explanation: The substring "iii" contains 3 vowel letters.
 *
 * Example 2:
 *   Input: s = "aeiou", k = 2
 *   Output: 2
 *   Explanation: Any substring of length 2 contains 2 vowels.
 *
 * Example 3:
 *   Input: s = "leetcode", k = 3
 *   Output: 2
 *   Explanation: "lee", "eet" and "ode" contain 2 vowels.
 *
 * Constraints:
 *   1 <= s.length <= 10^5
 *   s consists of lowercase English letters.
 *   1 <= k <= s.length
 *
 * @param {string} s
 * @param {number} k
 * @return {number}
 */

var maxVowels = function (s, k) {};

// tests:
const { test, summary } = require("../testUtils");

console.log("maxVowels: examples");
test(maxVowels, ["abciiidef", 3], 3);
test(maxVowels, ["aeiou", 2], 2);
test(maxVowels, ["leetcode", 3], 2);

console.log("\nmaxVowels: edge cases");
test(maxVowels, ["a", 1], 1); // single vowel
test(maxVowels, ["rhythms", 4], 0); // no vowels at all
test(maxVowels, ["tryhard", 4], 1); // one vowel somewhere
test(maxVowels, ["novowelsxyzaeiou", 5], 5); // best window at the very end

summary();
