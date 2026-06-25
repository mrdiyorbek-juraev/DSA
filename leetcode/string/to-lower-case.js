/**
 * 709. To Lower Case
 * Easy — https://leetcode.com/problems/to-lower-case/
 *
 * Return the string with every uppercase letter converted to lowercase,
 * without using the built-in toLowerCase().
 *
 * Approach: ASCII arithmetic
 *   'A'..'Z' (65..90) and 'a'..'z' (97..122) are 32 apart, so adding 32 to an
 *   uppercase code point yields its lowercase counterpart. Leave other chars as-is.
 *
 * Time:  O(n)   Space: O(n)
 */
var toLowerCase = function (s) {
  const differ = 32;
  let str = "";

  for (let i = 0; i < s.length; i++) {
    if (isUpperCase(s.codePointAt(i))) {
      str += String.fromCharCode(s.codePointAt(i) + differ);
    } else {
      str += s[i];
    }
  }

  return str;
};

function isUpperCase(code) {
  return code >= 65 && code <= 90;
}

module.exports = toLowerCase;
