console.log(Boolean('false'))
console.log(Boolean(false))
console.log('3' + 1)
console.log('3' - 1)
console.log('3' - ' 02 ')
console.log('3' * ' 02 ')
console.log(Number('1'))
console.log(Number('number'))
console.log(Number(null))
console.log(Number(false))

/* ==================================================================
 * OUTPUT
 *   Boolean('false')  -> true     (line 1)
 *   Boolean(false)    -> false    (line 2)
 *   '3' + 1           -> "31"     (line 3)
 *   '3' - 1           -> 2        (line 4)
 *   '3' - ' 02 '      -> 1        (line 5)
 *   '3' * ' 02 '      -> 6        (line 6)
 *   Number('1')       -> 1        (line 7)
 *   Number('number')  -> NaN      (line 8)
 *   Number(null)      -> 0        (line 9)
 *   Number(false)     -> 0        (line 10)
 *
 * THREE RULES THAT EXPLAIN EVERYTHING
 *
 * 1) Boolean(x): only the 8 FALSY values become false; everything else true.
 *      Falsy: false, 0, -0, 0n, "", null, undefined, NaN.
 *      -> Boolean('false') is a NON-EMPTY string -> true (the text "false"
 *         is irrelevant; only emptiness matters).            [lines 1-2]
 *
 * 2) `+` is the ONLY operator that prefers strings: if EITHER operand is a
 *    string, it does string CONCATENATION. Every other arithmetic operator
 *    ( - * / % ) is numeric-only and coerces strings to numbers.
 *      '3' + 1  -> "3" + "1" -> "31"   (concatenation)        [line 3]
 *      '3' - 1  -> 3 - 1     -> 2      (numeric)              [line 4]
 *
 * 3) String -> Number coercion TRIMS surrounding whitespace, then parses.
 *    " 02 " -> 2 (spaces trimmed, leading zero ignored — it's decimal, not octal).
 *      '3' - ' 02 ' -> 3 - 2 -> 1                             [line 5]
 *      '3' * ' 02 ' -> 3 * 2 -> 6                             [line 6]
 *
 * Number(x) specifics:
 *      Number('1')      -> 1     (valid numeric string)       [line 7]
 *      Number('number') -> NaN   (not a number -> NaN)        [line 8]
 *      Number(null)     -> 0     (null becomes 0)             [line 9]
 *      Number(false)    -> 0     (false->0, true->1)          [line 10]
 *      (gotchas: Number('') -> 0, but Number(undefined) -> NaN,
 *       and Number('  ') (only spaces) -> 0)
 *
 * QUICK MENTAL MODEL
 *   - Truthiness: memorize the 8 falsy values; all else is true.
 *   - See `+` with a string  -> think CONCATENATION.
 *   - See `- * / %`          -> think NUMBERS (strings get converted).
 *   - null -> 0, undefined -> NaN, false -> 0, true -> 1, ""/whitespace -> 0.
 * ================================================================== */