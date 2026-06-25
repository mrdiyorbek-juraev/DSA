---
name: review-solution
description: Review a DSA solution for correctness, edge cases, and time/space complexity, then suggest a cleaner or more optimal approach. Use when the user has written a solution and wants feedback, a complexity check, "is this optimal?", "did I miss any edge cases?", or a code review of their algorithm.
---

# Review a DSA solution

The user wrote a solution and wants honest, instructive feedback. Be direct about real problems; don't rubber-stamp.

## Checklist

1. **Correctness.** Trace the logic. Find a concrete failing input if it's wrong (don't just say "this might break" — give the input and the wrong output).

2. **Edge cases.** Check the usual suspects explicitly: empty input, single element, all-equal/duplicates, negatives/zero, very large values (overflow), already-sorted / reverse-sorted, and any problem-specific boundary. State which are handled and which are missed.

3. **Complexity.** State the solution's actual **time and space** complexity and *why* (which loop / recursion / data structure drives it). Compare against the optimal for this problem. If it's suboptimal, name the better complexity and the insight that gets there.

4. **Clarity & style.** Flag anything that hurts readability vs. the repo conventions (CLAUDE.md): naming, early returns, dead code, off-by-one risks. Keep suggestions small and concrete.

5. **Better approach (if any).** If a cleaner or more optimal solution exists, show it following the repo template, and explain the trade-off (e.g. extra space for less time). If their solution is already optimal, say so plainly.

## Output shape

- Lead with a one-line verdict: correct/incorrect + optimal/suboptimal.
- Then the findings grouped by the checklist above, most important first.
- Offer to apply fixes rather than silently rewriting their file.
