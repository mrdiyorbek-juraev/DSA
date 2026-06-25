console.log(JSON.stringify([1,2,null,3]))
console.log(JSON.stringify([1,2,undefined,3]))
console.log(null === undefined)
console.log(null == undefined)
console.log(null == 0)
console.log(null < 0)
console.log(null > 0)
console.log(null <= 0)
console.log(null >= 0)
console.log(undefined == 0)
console.log(undefined < 0)
console.log(undefined > 0)
console.log(undefined <= 0)
console.log(undefined >= 0)

// [1,2,null,3]
// [1,2,null,3]
// false
// true
// false
// false
// false
// true
// true
// false
// false
// false
// false
// false

/* ==================================================================
 * KEY IDEAS
 *
 * (A) JSON.stringify turns `undefined` INSIDE AN ARRAY into null.
 *       JSON.stringify([1,2,null,3])      -> "[1,2,null,3]"
 *       JSON.stringify([1,2,undefined,3]) -> "[1,2,null,3]"  (undefined -> null)
 *     (In an OBJECT, an undefined value makes the key be OMITTED instead;
 *      and JSON.stringify(undefined) alone returns the value undefined.)
 *
 * (B) Strict vs loose equality of null/undefined:
 *       null === undefined -> false  (different types, no coercion)
 *       null ==  undefined -> true   (special rule: they loosely equal
 *                                     ONLY each other and themselves)
 *
 * (C) THE BIG ONE — `==` and the relational operators ( < <= > >= ) use
 *     DIFFERENT rules, which is why null behaves "inconsistently":
 *
 *     With `==` : null and undefined are NOT converted to numbers. They
 *                 only loosely-equal null/undefined, nothing else.
 *       null == 0       -> false
 *       undefined == 0  -> false
 *
 *     With < <= > >= : operands ARE converted to numbers.
 *                 null -> 0,   undefined -> NaN.
 *       null < 0   -> 0 < 0   -> false
 *       null > 0   -> 0 > 0   -> false
 *       null <= 0  -> 0 <= 0  -> true     <-- !!
 *       null >= 0  -> 0 >= 0  -> true     <-- !!
 *
 *   ==> The famous paradox:  (null >= 0) is true and (null <= 0) is true,
 *       yet (null == 0) is FALSE. Not a bug — `>=`/`<=` coerce null to 0,
 *       but `==` has a special null/undefined rule that skips numeric
 *       coercion entirely. Two different algorithms.
 *
 * (D) undefined in relational comparisons -> NaN, and NaN compared with
 *     anything is ALWAYS false:
 *       undefined < 0  -> NaN < 0  -> false
 *       undefined > 0  -> false
 *       undefined <= 0 -> false
 *       undefined >= 0 -> false
 *     So all four undefined comparisons are false (unlike null's <=/>=).
 *
 * QUICK MENTAL MODEL
 *   - null == undefined (true), but null == 0 / undefined == 0 (false).
 *   - `==` with null/undefined: matches ONLY null/undefined — never coerces.
 *   - `< <= > >=`: coerce -> null becomes 0, undefined becomes NaN.
 *   - NaN comparisons are always false -> undefined loses every relational test.
 *   - That's why null has the weird >=0 && <=0 true but ==0 false.
 * ================================================================== */