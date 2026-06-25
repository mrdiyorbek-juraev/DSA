/**
 * 125. Valid Palindrome
 * Easy — https://leetcode.com/problems/valid-palindrome/
 *
 * A phrase is a palindrome if, after lowercasing and dropping every
 * non-alphanumeric character, it reads the same forwards and backwards.
 *
 * Approach: two pointers (converge from both ends)
 *   Walk `left` from the start and `right` from the end toward each other.
 *   Skip any char that isn't alphanumeric. Compare the two real chars
 *   (case-insensitively); a single mismatch means it's not a palindrome.
 *   No cleaned copy is built, so we use O(1) space and can bail early.
 *
 * Time:  O(n)   Space: O(1)
 */
function isPalindrome(s) {
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    if (!isAlphanumeric(s.codePointAt(left))) {
      left++;
      continue;
    }
    if (!isAlphanumeric(s.codePointAt(right))) {
      right--;
      continue;
    }
    // Both sides point at real chars — compare them, case-insensitively.
    if (s[left].toLowerCase() !== s[right].toLowerCase()) {
      return false;
    }
    left++;
    right--;
  }

  return true;
}

// ASCII ranges: '0'–'9' = 48–57, 'A'–'Z' = 65–90, 'a'–'z' = 97–122
function isAlphanumeric(code) {
  const isDigit = code >= 48 && code <= 57;
  const isUpper = code >= 65 && code <= 90;
  const isLower = code >= 97 && code <= 122;
  return isDigit || isUpper || isLower;
}

module.exports = isPalindrome;
