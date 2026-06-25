/**
 * 412. Fizz Buzz
 * Easy — https://leetcode.com/problems/fizz-buzz/
 *
 * Return a length-n array where each i (1..n) is "Fizz" if divisible by 3,
 * "Buzz" if divisible by 5, "FizzBuzz" if both, otherwise the number itself.
 *
 * Approach: string building
 *   Append "Fizz" and/or "Buzz" independently; the "FizzBuzz" case falls out
 *   automatically when both fire. Empty string (falsy) means neither matched,
 *   so fall back to the number. Scales to more rules without combinatorics.
 *
 * Time:  O(n)   Space: O(n)  (the output array)
 */
var fizzBuzz = function (n) {
  const result = [];
  for (let i = 1; i <= n; i++) {
    let s = "";
    if (i % 3 === 0) s += "Fizz";
    if (i % 5 === 0) s += "Buzz";
    result.push(s || String(i));
  }
  return result;
};

module.exports = fizzBuzz;
