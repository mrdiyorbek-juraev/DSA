
/**
 * 1. Two Sum
 * Easy — https://leetcode.com/problems/two-sum/
 *
 * Return the indices of the two numbers in nums that add up to target.
 * Exactly one solution exists; an element can't be used twice.
 *
 * Approach: hash map (one pass, complement lookup)
 *   As we scan, for each num we ask: have we already seen its
 *   complement (target - num)? A Map of value -> index answers that
 *   in O(1). If yes, we've found the pair. If no, store num and move on.
 *
 * Time:  O(n)   Space: O(n)
 */
function twoSum(nums, target) {
  const seen = new Map(); // value -> index where we saw it

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }

    seen.set(nums[i], i);
  }

  return []; // problem guarantees a solution, so this never hits
}

module.exports = twoSum;