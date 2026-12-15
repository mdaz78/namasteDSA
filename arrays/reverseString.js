/**
 * LeetCode 344: Reverse String
 * https://leetcode.com/problems/reverse-string/
 *
 * Write a function that reverses a string. The input string is given as an
 * array of characters s.
 *
 * You must do this by modifying the input array in-place with O(1) extra
 * memory.
 *
 * Example 1:
 *   Input: s = ["h","e","l","l","o"]
 *   Output: ["o","l","l","e","h"]
 *
 * Example 2:
 *   Input: s = ["H","a","n","n","a","h"]
 *   Output: ["h","a","n","n","a","H"]
 *
 * Constraints:
 *   1 <= s.length <= 10^5
 *   s[i] is a printable ascii character.
 *
 * @param {character[]} s
 * @return {void} Do not return anything, modify s in-place instead.
 */

var reverseString = function (s) {
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    [s[left], s[right]] = [s[right], s[left]];
    left += 1;
    right -= 1;
  }
};

var reverseStringAlternativeSolution = function (s) {
  const len = s.length;

  for (let i = 0; i < len / 2; i++) {
    let temp = s[i];
    s[i] = s[len - 1 - i];
    s[len - 1 - i] = temp;
  }
};

// tests:
const { test, summary, firstArg } = require("../testUtils");

// both solutions return nothing, so check s after the call
for (const reverseFn of [reverseString, reverseStringAlternativeSolution]) {
  console.log(`${reverseFn.name}: examples`);
  test(reverseFn, [["h", "e", "l", "l", "o"]], ["o", "l", "l", "e", "h"], firstArg);
  test(reverseFn, [["H", "a", "n", "n", "a", "h"]], ["h", "a", "n", "n", "a", "H"], firstArg);

  console.log(`\n${reverseFn.name}: edge cases`);
  test(reverseFn, [["a"]], ["a"], firstArg); // single character
  test(reverseFn, [["a", "b"]], ["b", "a"], firstArg); // two characters
  test(reverseFn, [["a", "b", "c"]], ["c", "b", "a"], firstArg); // odd length: middle stays
  console.log();
}

summary();
