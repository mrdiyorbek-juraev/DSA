function a(){
}
const b = function() {
  
}

const c = function d() {
  console.log(typeof d)
  d = 'e'
  console.log(typeof d)
}

console.log(typeof a)   // "function"
console.log(typeof b)   // "function"
console.log(typeof c)   // "function"
console.log(typeof d)   // "undefined"  <-- the key one
c();
// inside c(): "function"  then  "function"

/* ==================================================================
 * OUTPUT (non-strict, as BFE runs)
 *   typeof a -> "function"
 *   typeof b -> "function"
 *   typeof c -> "function"
 *   typeof d -> "undefined"
 *   c() logs: "function"  then  "function"
 *
 * THE CONCEPT: a NAMED FUNCTION EXPRESSION (NFE)
 *   const c = function d() { ... }
 *   The name `d` is visible ONLY INSIDE the function's own body. It is NOT
 *   added to the surrounding scope. So from outside, `d` does not exist.
 *
 * LINE BY LINE
 *   a: function declaration            -> typeof a -> "function"
 *   b: anonymous function expression   -> typeof b -> "function"
 *   c: named function expression       -> typeof c -> "function"
 *   d: the NFE's internal name. Outside the body it is undeclared.
 *      `typeof` on an undeclared variable returns "undefined" WITHOUT
 *      throwing (typeof is the one safe way to probe an unknown name).
 *      -> typeof d -> "undefined"
 *
 * INSIDE c():
 *   console.log(typeof d)  -> "function"   (here `d` IS the function itself)
 *   d = 'e'                -> the NFE name is a READ-ONLY binding.
 *                             non-strict: the assignment SILENTLY FAILS.
 *                             strict mode: it THROWS a TypeError.
 *   console.log(typeof d)  -> "function"   (still the function; assign ignored)
 *
 * WHY THE NAME EXISTS AT ALL
 *   The internal name lets a function expression refer to ITSELF (e.g. for
 *   recursion) without relying on the outer variable, which could be
 *   reassigned:
 *       const fac = function self(n) { return n <= 1 ? 1 : n * self(n-1) }
 *   It also gives the function a real `.name` for stack traces/debugging.
 *
 * QUICK MENTAL MODEL
 *   - NFE name = private to the function body; invisible outside.
 *   - typeof undeclaredVar -> "undefined" (never throws).
 *   - The NFE name binding is read-only: reassigning it is a no-op
 *     (non-strict) or a TypeError (strict).
 * ================================================================== */


