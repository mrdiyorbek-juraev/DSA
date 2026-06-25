---
name: new-problem
description: Scaffold a new LeetCode/DSA problem file in this repo with the standard template. Use when the user wants to start a new problem — they may give a LeetCode URL, a problem number, a title, or paste the problem statement. Creates leetcode/<topic>/<slug>.js with the header comment, function stub, and module.exports, but does NOT solve it.
---

# Scaffold a new DSA problem

Goal: create a ready-to-solve file so the user can start working. **Do not solve the problem** unless they explicitly ask — this skill only sets up the file.

## Steps

1. **Identify the problem.** From whatever the user gave (URL, number, title, or pasted statement), determine:
   - Problem number and exact title
   - Difficulty
   - The canonical LeetCode function signature (name + params)
   - The best-fit `<topic>` folder (see CLAUDE.md list; create a new one only if nothing fits)
   - The kebab-case `<slug>` (the LeetCode title slug)

   If you only have partial info and can't infer the signature confidently, ask the user for the function signature or a link rather than guessing.

2. **Create** `leetcode/<topic>/<slug>.js` using the template in CLAUDE.md:
   - Fill the header: number, title, difficulty, URL, a 1–3 sentence restatement.
   - Leave `Approach:` as a `TODO` line and complexity as `O(?)` placeholders — the user fills these as they solve.
   - Write the function stub with the real signature and a `// TODO` body.
   - Add `module.exports = <fnName>;`.

3. **Confirm** with a one-line summary: path created + the pattern(s) this problem usually tests, as a gentle hint (one line, no spoilers). Then stop — let them attempt it.

## Notes

- If the file already exists, don't overwrite — tell the user and ask whether to open it or pick a new slug.
- Match the style of existing files in the repo.
