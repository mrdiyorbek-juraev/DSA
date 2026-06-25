Promise.resolve(1)
.then((val) => {
  console.log(val) //1
  return val + 1 
}).then((val) => {
  console.log(val) // 2
}).then((val) => {
  console.log(val) // undefined
  return Promise.resolve(3)
    .then((val) => {
      console.log(val) // 3
    })                 
}).then((val) => {
  console.log(val) // undefined
  return Promise.reject(4)
}).catch((val) => {
  console.log(val) //4
}).finally((val) => {
  console.log(val) //undefined 
  return 10
}).then((val) => {
  console.log(val)   // undefined
})

/* ==================================================================
 * OUTPUT
 *   1
 *   2
 *   undefined
 *   3
 *   undefined
 *   4
 *   undefined
 *   undefined
 *
 * It's ONE linear chain, so each handler waits for the previous one —
 * execution runs sequentially top to bottom.
 *
 * STEP-BY-STEP
 *   1) .then  val = 1            -> logs 1,         returns val+1 = 2
 *   2) .then  val = 2            -> logs 2,         no return  -> undefined
 *   3) .then  val = undefined    -> logs undefined, returns a PROMISE
 *        inner .then val = 3     -> logs 3,         inner resolves to undefined
 *   4) .then  val = undefined    -> logs undefined, returns Promise.reject(4)
 *                                   -> the chain now REJECTS with 4
 *   5) .catch val = 4            -> logs 4,         no return -> resolves undefined
 *   6) .finally val = undefined  -> logs undefined, return 10 is IGNORED
 *   7) .then  val = undefined    -> logs undefined
 *
 * THE THREE CONCEPTS BEING TESTED
 *
 * 1) A .then callback with no `return` yields `undefined`, which becomes
 *    the next `val`. (steps 2->3, inner->4)
 *
 * 2) Returning a Promise from .then makes the chain WAIT and adopt that
 *    promise's resolved value. In step 3 the returned inner promise logs 3
 *    but returns nothing, so it resolves to `undefined` -> that's what
 *    step 4 receives. (Step 3 logs `undefined` BEFORE `3` because the outer
 *    log is synchronous in the callback; the inner .then is a later microtask.)
 *
 * 3) .finally is the trap — two special rules:
 *      - It receives NO argument, so val is always `undefined`.
 *      - Its return value is IGNORED. `return 10` does nothing; finally is a
 *        pass-through of whatever the previous step settled with (undefined
 *        from .catch). finally can only affect the chain by THROWING or
 *        returning a REJECTED promise — a plain return is discarded.
 *    That's why the final .then logs `undefined`, not `10`.
 *
 * QUICK RULES
 *   - no return            -> undefined flows down
 *   - return a promise     -> chain waits and unwraps it
 *   - .catch w/o rethrow   -> chain goes back to "resolved"
 *   - .finally             -> no arg in; return value ignored;
 *                             pass-through unless it throws/rejects
 * ================================================================== */