const p1 = Promise.resolve(1)
const p2 = new Promise((resolve) => resolve(p1))
const p3 = Promise.resolve(p1)
const p4 = p2.then(() => new Promise((resolve) => resolve(p3)))
const p5 = p4.then(() => p4)

console.log(p1 == p2)  // false
console.log(p1 == p3)  // true
console.log(p3 == p4)  // false
console.log(p4 == p5)  // false

/* ==================================================================
 * OUTPUT
 *   p1 == p2 -> false
 *   p1 == p3 -> true     <-- the surprising one
 *   p3 == p4 -> false
 *   p4 == p5 -> false
 *
 * `==` between promises compares OBJECT IDENTITY (same reference?), not the
 * resolved value. So the whole quiz is: "which lines create a NEW promise
 * object, and which return an EXISTING one?"
 *
 * THE TWO RULES
 *
 * 1) `new Promise(executor)` ALWAYS creates a brand-new promise object,
 *    even if the executor resolves it with another promise.
 *       p2 = new Promise((res) => res(p1))   // new object, NOT p1
 *       -> p1 == p2 -> false
 *
 * 2) `Promise.resolve(x)` is special:
 *       - if x is ALREADY a native Promise, it returns that SAME promise
 *         (no wrapping, same reference).
 *       - if x is a non-promise/thenable, it wraps it in a new promise.
 *       p3 = Promise.resolve(p1)   // p1 is already a promise -> returns p1
 *       -> p1 == p3 -> true   (p3 IS p1, the exact same object)
 *
 * 3) `.then()` (and .catch/.finally) ALWAYS return a NEW promise.
 *       p4 = p2.then(...)   // brand-new promise
 *       -> p3 == p4 -> false   (p3 is p1; p4 is a fresh .then result)
 *       p5 = p4.then(() => p4) // .then makes a new promise; returning p4
 *                              // from the callback does NOT make p5 === p4
 *       -> p4 == p5 -> false
 *
 * THE CONTRAST TO REMEMBER
 *   new Promise(res => res(p1))  -> NEW object        (p2 !== p1)
 *   Promise.resolve(p1)          -> SAME object if p1 is a promise (p3 === p1)
 *   anyPromise.then(...)         -> always a NEW object
 *
 * QUICK MENTAL MODEL
 *   - Comparing promises with == / === checks identity, not value.
 *   - new Promise(...)      => always new.
 *   - Promise.resolve(p)    => returns p unchanged if p is already a promise;
 *                              otherwise wraps it.
 *   - .then/.catch/.finally => always return a new promise.
 * ================================================================== */