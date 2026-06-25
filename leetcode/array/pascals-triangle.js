/**
 * 118. Pascal's Triangle
 * Easy — https://leetcode.com/problems/pascals-triangle/
 *
 * Return the first numRows of Pascal's triangle. Each row starts and ends
 * with 1; every interior value is the sum of the two values above it.
 *
 * Approach: bottom-up dynamic programming
 *   Build each row from the previous one already stored in `res`.
 *   Recurrence: triangle[i][j] = triangle[i-1][j-1] + triangle[i-1][j],
 *   with the row ends fixed at 1.
 *
 * Time:  O(numRows^2)   Space: O(numRows^2)  (the output itself)
 */
var generate = function (numRows) {
  const res = [];
  for (let i = 1; i <= numRows; i++) {
    const row = [];
    for (let j = 1; j <= i; j++) {
      if (j === 1 || j === i) {
        row.push(1);
      } else {
        // interior: sum of the two numbers above (previous row = res[i-2])
        row.push(res[i - 2][j - 2] + res[i - 2][j - 1]);
      }
    }
    res.push(row);
  }
  return res;
};

module.exports = generate;

/* ------------------------------------------------------------------ *
 * Alternative A — build each row from the previous row directly.
 * Same O(n^2)/O(n^2) cost, but clearer indices (no res[i-2][j-2]).
 *
 *   function generateA(numRows) {
 *     const res = [];
 *     for (let i = 0; i < numRows; i++) {
 *       const prev = res[i - 1];           // undefined on the first row
 *       const row = [1];                   // every row starts with 1
 *       for (let j = 1; j < i; j++) {
 *         row.push(prev[j - 1] + prev[j]); // sum two neighbors above
 *       }
 *       if (i > 0) row.push(1);            // and ends with 1 (except row 0)
 *       res.push(row);
 *     }
 *     return res;
 *   }
 *
 * Alternative B — "shift and add" with map (each row in one expression).
 * A new row is the previous row added to a shifted copy of itself;
 * prev[j-1] || 0 treats the off-edge neighbor as 0 (auto leading 1).
 *
 *   function generateB(numRows) {
 *     const res = [];
 *     for (let i = 0; i < numRows; i++) {
 *       if (i === 0) { res.push([1]); continue; }
 *       const prev = res[i - 1];
 *       const row = prev.map((num, j) => num + (prev[j - 1] || 0));
 *       row.push(1);
 *       res.push(row);
 *     }
 *     return res;
 *   }
 * ------------------------------------------------------------------ */
