/**
 * 28. Find the Index of the First Occurrence in a String
 * Easy — https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/
 *
 * Return the index of the first occurrence of needle in haystack, or -1.
 *
 * Approach: fixed-size sliding window
 *   Slide a window of length needle.length across haystack. At each start i,
 *   compare the window haystack[i .. i+needle.length] against needle; return
 *   the first i that matches. The last index worth trying is
 *   haystack.length - needle.length.
 *
 * Time:  O(n * m)   Space: O(m)  (m = needle.length, for the sliced window)
 */
var strStr = function (haystack, needle) {
  for (let i = 0; i <= haystack.length - needle.length; i++) {
    if (haystack.slice(i, i + needle.length) === needle) {
      return i;
    }
  }
  return -1;
};

module.exports = strStr;
