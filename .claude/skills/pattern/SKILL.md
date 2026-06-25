---
name: pattern
description: Explain a DSA pattern/technique in depth with its template, when to reach for it, complexity, and a curated list of practice problems. Use when the user wants to learn or review a technique (e.g. "explain sliding window", "when do I use a monotonic stack", "two pointers vs binary search") rather than solve one specific problem.
---

# Teach a DSA pattern

The user wants to internalize a *technique* so they recognize it across problems. Build a reusable mental model, not a one-off answer.

## Structure your explanation

1. **The core idea** — what the pattern is and the one-sentence intuition for *why* it works.

2. **Recognition signals** — concrete cues in a problem statement that should make the user reach for this pattern (e.g. "sorted array + find a pair" → two pointers; "longest/shortest substring with a constraint" → sliding window; "next greater element" → monotonic stack).

3. **Template** — a minimal, reusable JavaScript skeleton for the pattern, consistent with the repo style. Keep it generic so the user can adapt it.

4. **Complexity** — typical time/space for the pattern and what drives it.

5. **Common pitfalls** — off-by-one, shrinking the window wrong, forgetting to update state, integer overflow, etc.

6. **Practice ladder** — 4–6 problems using this pattern, ordered easy → hard, each with a one-line note on the twist it adds. Prefer ones not yet in the repo so they have something to do next. Offer to scaffold any of them via the `new-problem` skill.

## Notes

- Tie the pattern back to any problems already in `leetcode/` that use it, if present.
- If the user names a specific problem, generalize from it to the pattern, then point back to other problems.
