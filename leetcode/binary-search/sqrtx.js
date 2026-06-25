/**
 * 69. Sqrt(x)
 * Easy — https://leetcode.com/problems/sqrtx/
 *
 * Return floor(sqrt(x)) without any exponent/sqrt built-in.
 *
 * Approach: binary search on the answer
 *   Find the largest r in [0, x] with r*r <= x. The predicate
 *   "r*r <= x" is monotonic (true for small r, false past the root),
 *   so we binary-search the boundary, halving the range each round.
 *
 * Time:  O(log x)   Space: O(1)
 */
function mySqrt(x) {
  let low = 0;
  let high = x;
  let answer = 0; // best valid r found so far

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);

    if (mid * mid > x) {
      // too big — the real answer is strictly below mid
      high = mid - 1;
    } else {
      // mid * mid <= x → mid is valid; record it and reach higher
      answer = mid;
      low = mid + 1;
    }
  }

  return answer;
}

module.exports = mySqrt;
