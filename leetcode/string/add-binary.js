/**
 * 67. Add Binary
 * Easy — https://leetcode.com/problems/add-binary/
 *
 * Given two binary strings a and b, return their sum as a binary string.
 *
 * Approach: right-to-left column addition with carry  (NOT YET SOLVED)
 *   Two pointers at the ends of a and b; add digit + digit + carry per column,
 *   record (sum % 2), carry = Math.floor(sum / 2). Build the result backwards
 *   and keep going while either pointer is valid OR carry !== 0.
 *   Avoids converting to a Number (a can be 10^4 bits → far past 2^53).
 *
 * Time:  O(max(n, m))   Space: O(max(n, m))
 */
function addBinary(a, b) {
  // TODO: implement the column-addition loop.
}

module.exports = addBinary;
