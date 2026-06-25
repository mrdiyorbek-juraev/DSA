# Progress Log

Running record of problems practiced, the pattern each one drills, and where I'm still shaky. Used at the start of each session for spaced repetition — revisit shaky patterns before fading.

## Patterns covered so far

| Pattern | Status | Problems |
|---------|--------|----------|
| Hash map (complement lookup) | solid | Two Sum |
| Two pointers (converge from ends) | solid | Valid Palindrome |
| Binary search on the answer | learning | Sqrt(x) |
| Fixed-size sliding window | solid | Find First Occurrence (strStr) |
| String building / simulation | solid | Fizz Buzz |
| ASCII arithmetic | solid | To Lower Case |

## Session log

### 2026-06-24
- **28. Find First Occurrence (strStr)** — `string/` — fixed-size sliding window. First tried `split`/`indexOf` built-ins (wrong: tracks array positions, not char indices). Landed the window with `slice(i, i + needle.length)`. ✅ Accepted.
- **412. Fizz Buzz** — `string/` — bug: used `=` instead of `===`; missing the `else` number branch. Learned string-building variant. ✅ Accepted.
- **125. Valid Palindrome** — `two-pointers/` — bug: filter only kept letters (97–122), dropped digits → `"0P"` failed. Fixed with digit range. Then learned the O(1)-space two-pointer version (3 ways total). ✅ Accepted.
- **69. Sqrt(x)** — `binary-search/` — **binary search on the answer**. Got stuck on loop structure (kept halving `mid` instead of moving `low`/`high`) and the `answer = mid` "remember the candidate" step. ✅ Accepted after coaching.
- **1. Two Sum** — `array/` — brute force first (O(n²)), bugs: pushed values not indices, inner loop `j` started at 1 (same-element reuse). Fixed with `j = i + 1`, then learned O(n) hash-map complement. ✅ Accepted.
- **709. To Lower Case** — `string/` — ASCII arithmetic (+32). ✅ Accepted.

## Weak spots — target next

- **Binary search loop mechanics**: recompute `mid` from `low`/`high` each round; move bounds with `mid ± 1`; remember the candidate. Drill: *Search Insert Position*, *Find First/Last Position*, *Koko Eating Bananas*.
- **Don't reach for built-ins that don't model the problem** (the `split`/`indexOf` and binary→decimal traps). Write the explicit loop.

## Unfinished

- **67. Add Binary** — `string/add-binary.js` — scaffolded with approach (right-to-left column add with carry, no Number conversion). Not yet implemented.

## Next-up queue (sibling problems by pattern)

- Two pointers: Valid Palindrome II, Two Sum II (sorted), Container With Most Water, Reverse String
- Hash map: Contains Duplicate, Valid Anagram, Group Anagrams, Subarray Sum Equals K
- Binary search: Search Insert Position, Find First/Last Position, Koko Eating Bananas
- Sliding window: Longest Substring Without Repeating Characters (variable-size)
