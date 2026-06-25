console.log(0 == false)
console.log('' == false)
console.log([] == false)
console.log(undefined == false)
console.log(null == false)
console.log('1' == true)
console.log(1n == true)
console.log(' 1     ' == true)

/* ==================================================================
 * OUTPUT
 *   0 == false          -> true
 *   '' == false         -> true
 *   [] == false         -> true
 *   undefined == false  -> false   <-- trap
 *   null == false       -> false   <-- trap
 *   '1' == true         -> true
 *   1n == true          -> true
 *   ' 1     ' == true   -> true
 *
 * THE ONE RULE THAT DRIVES ALL OF THIS
 *   In `x == boolean`, the BOOLEAN IS CONVERTED TO A NUMBER FIRST:
 *       false -> 0,   true -> 1.
 *   So you are NEVER really comparing against true/false — you're comparing
 *   against 0 or 1. Then the other side is coerced toward a number too.
 *
 * LINE BY LINE  (false -> 0, true -> 1)
 *   0 == false   -> 0 == 0            -> true
 *   '' == false  -> '' == 0 -> 0 == 0 -> true   ('' -> 0)
 *   [] == false  -> [] == 0           -> true
 *        ([] -> ToPrimitive -> '' -> 0, so 0 == 0)
 *   undefined == false -> undefined == 0 -> FALSE
 *        (special rule: undefined loosely equals ONLY null/undefined,
 *         it is NOT coerced to a number here)
 *   null == false      -> null == 0      -> FALSE   (same special rule)
 *   '1' == true  -> '1' == 1 -> 1 == 1   -> true    ('1' -> 1)
 *   1n  == true  -> 1n == 1              -> true    (BigInt vs Number
 *                                          compared by mathematical value)
 *   ' 1     ' == true -> ' 1 ' == 1 -> 1 == 1 -> true
 *        (string -> number trims whitespace: ' 1 ' -> 1)
 *
 * THE BIG TRAP: "falsy" is NOT the same as "== false"
 *   undefined and null are FALSY (Boolean(undefined) === false), yet
 *   `undefined == false` and `null == false` are BOTH false — because
 *   `== false` really means `== 0`, and null/undefined never equal 0
 *   under ==. They only loosely-equal each other.
 *      Boolean(undefined) -> false   BUT   undefined == false -> false
 *
 * QUICK MENTAL MODEL
 *   - `== true`  really means `== 1`;  `== false` really means `== 0`.
 *   - null/undefined == ONLY null/undefined (never 0, '', false, etc.).
 *   - Everything else coerces toward number ('' -> 0, '1' -> 1, [] -> '' -> 0).
 *   - Don't confuse truthiness (Boolean(x)) with loose equality (x == false).
 * ================================================================== */

