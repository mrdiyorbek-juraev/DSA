console.log([] + [])
console.log([] + 1)
console.log([[]] + 1)
console.log([[1]] + 1)
console.log([[[[2]]]] + 1)
console.log([] - 1)
console.log([[]] - 1)
console.log([[1]] - 1)
console.log([[[[2]]]] - 1)
console.log([] + {})
console.log({} + {})
console.log({} - {});

/* ==================================================================
 * OUTPUT
 *   [] + []           -> ""    (empty string -> prints a BLANK line)
 *   [] + 1            -> "1"
 *   [[]] + 1          -> "1"
 *   [[1]] + 1         -> "11"
 *   [[[[2]]]] + 1     -> "21"
 *   [] - 1            -> -1
 *   [[]] - 1          -> -1
 *   [[1]] - 1         -> 0
 *   [[[[2]]]] - 1     -> 1
 *   [] + {}           -> "[object Object]"
 *   {} + {}           -> "[object Object][object Object]"
 *   {} - {}           -> NaN
 *
 * STEP 1 — every object/array is first turned into a PRIMITIVE (ToPrimitive).
 *   For `+` and `-`, valueOf() returns the object itself (not a primitive),
 *   so JS falls back to toString():
 *     Array.toString() = join(',') of its elements
 *       []         -> ""
 *       [[]]       -> ""    (inner []->"" , outer joins one element -> "")
 *       [[1]]      -> "1"
 *       [[[[2]]]]  -> "2"   (single deeply-nested value collapses to "2")
 *     ({}).toString() -> "[object Object]"
 *
 * STEP 2 — apply the operator to those primitives.
 *
 *   `+`  : if either side is a STRING after step 1 -> CONCATENATION.
 *          (arrays stringify to their join; objects to "[object Object]")
 *       [] + []        -> "" + ""  -> ""                     (blank line)
 *       [] + 1         -> "" + 1   -> "1"
 *       [[]] + 1       -> "" + 1   -> "1"
 *       [[1]] + 1      -> "1" + 1  -> "11"
 *       [[[[2]]]] + 1  -> "2" + 1  -> "21"
 *       [] + {}        -> "" + "[object Object]" -> "[object Object]"
 *       {} + {}        -> "[object Object]" + "[object Object]"
 *                         -> "[object Object][object Object]"
 *
 *   `-`  : ALWAYS numeric -> the string primitive is converted to a number.
 *          ("" -> 0, "1" -> 1, "2" -> 2, "[object Object]" -> NaN)
 *       [] - 1         -> 0 - 1   -> -1
 *       [[]] - 1       -> 0 - 1   -> -1
 *       [[1]] - 1      -> 1 - 1   ->  0
 *       [[[[2]]]] - 1  -> 2 - 1   ->  1
 *       {} - {}        -> NaN - NaN -> NaN
 *
 * GOTCHA — leading `{` can be parsed as a BLOCK, not an object.
 *   Inside console.log(...) the `{}` here is always an EXPRESSION (an object),
 *   so {} + {} concatenates as above. BUT typing `{} + []` at the START of a
 *   statement (e.g. in the console) makes the first `{}` an empty BLOCK, so it
 *   evaluates `+[]` -> 0. Position changes the parse. Not happening here, but
 *   it's the classic trick question behind this quiz.
 *
 * QUICK MENTAL MODEL
 *   - object/array -> primitive via toString() (for + and -).
 *   - Array.toString = elements joined by ","; single nested value collapses
 *     to that value; [] and [[]] both -> "".
 *   - `+` with any string -> concatenate; `-` -> numbers ("" -> 0, {} -> NaN).
 *   - {} as the FIRST token of a statement may be a block, not an object.
 * ================================================================== */


