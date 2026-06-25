# DSA Practice Repo

Personal data-structures & algorithms practice. The owner is **learning** — the goal is understanding patterns, not just passing tests. Optimize every interaction for that.

## Layout

```
leetcode/<topic>/<problem-slug>.js
```

- `<topic>` is the primary category: `string`, `array`, `hash-table`, `two-pointers`, `sliding-window`, `binary-search`, `linked-list`, `stack`, `tree`, `graph`, `heap`, `dynamic-programming`, `backtracking`, `greedy`, `bit-manipulation`, `math`, etc. Create the folder if it doesn't exist.
- `<problem-slug>` is the kebab-cased LeetCode title, e.g. `find-the-index-of-the-first-occurrence-in-a-string.js`.

## Language & style

- Plain **JavaScript** (`.js`), no build step, no dependencies.
- Solutions are written as named functions matching the LeetCode signature (e.g. `function strStr(haystack, needle) { ... }`), exported with `module.exports` so they can be unit-tested with Node.
- Prefer clarity over cleverness. Readable variable names (`left`/`right`, `slow`/`fast`, `seen`, `count`), early returns, no golfing.
- ES2020+ is fine (optional chaining, `Map`/`Set`, `??`). Run with Node.

## Solution file template

Every problem file should follow this shape:

```js
/**
 * <Problem number>. <Problem title>
 * <difficulty> — https://leetcode.com/problems/<slug>/
 *
 * <1–3 sentence restatement of the problem in your own words.>
 *
 * Approach: <name the pattern, e.g. "two pointers", "sliding window">
 *   <2–4 lines explaining the idea>
 *
 * Time:  O(...)   Space: O(...)
 */
function solution(/* args */) {
  // ...
}

module.exports = solution;
```

## How to help me (important)

- **Teach, don't just solve.** When I'm working a problem, lead with the *pattern* and a *hint* before code. Let me attempt it. Only give the full solution if I ask or I'm clearly stuck.
- Always state **time and space complexity** and *why*.
- Point out **edge cases** (empty input, single element, duplicates, negatives, overflow, etc.).
- When a brute-force exists, name it and its complexity first, then the optimal approach and the insight that unlocks it.
- Relate each problem to **sibling problems** that use the same pattern so I build a mental index.
- Keep solutions consistent with the template and the existing files in the repo.

## Running / testing

There's no test runner configured yet. To sanity-check a solution quickly:

```bash
node -e "const f = require('./leetcode/string/some-problem.js'); console.log(f(...args))"
```

If I ask for tests, add a small inline `if (require.main === module) { ... }` block or a sibling `*.test.js` using plain `console.assert` — no test framework.
