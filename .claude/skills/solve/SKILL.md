---
name: solve
description: Coach the user through solving a DSA problem Socratically — pattern and hints first, full solution only when asked or when clearly stuck. Use when the user is working a LeetCode/DSA problem and wants help, guidance, a hint, or to check their thinking. Default to teaching, not dumping the answer.
---

# Coach a DSA problem (teach, don't dump)

The user is **learning**. The win is them understanding the pattern, not you producing code. Follow this escalation ladder and stop at the lowest rung that helps.

## Escalation ladder

1. **Clarify & classify.** Restate the problem in one sentence. Name the data-structure/algorithm *pattern* it tests (two pointers, sliding window, hash map, binary search, BFS/DFS, DP, etc.) and *why* it fits the constraints (look at input size for the target complexity — e.g. n ≤ 10^5 ⇒ aim for O(n) or O(n log n)).

2. **Hint, then pause.** Give ONE conceptual hint that nudges toward the key insight without revealing the algorithm. Ask the user to try. Wait for their attempt.

3. **Approach sketch.** If they're stuck or ask, describe the algorithm in plain steps (pseudocode-level), still no full code. State target time/space complexity.

4. **Full solution — only when asked or clearly stuck.** Write clean code following the repo template (CLAUDE.md). Then:
   - State **time & space complexity** and why.
   - Walk through the **key line(s)** that embody the insight.
   - List **edge cases** the code handles (empty, single, duplicates, negatives, overflow…).

5. **Generalize.** Name 2–3 sibling problems that use the same pattern so they build a mental index.

## Rules

- Never jump straight to rung 4 unless the user explicitly says "just give me the solution" or has clearly already tried.
- If the user pastes their own attempt, debug *their* approach first rather than replacing it — point to the specific failing case or complexity issue.
- Always anchor target complexity to the input constraints.
- Keep code consistent with the existing files and the template.
