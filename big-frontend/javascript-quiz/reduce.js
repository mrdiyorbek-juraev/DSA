[1,2,3].reduce((a,b) => {
  console.log(a,b)
});

[1,2,3].reduce((a,b) => {
  console.log(a,b)
}, 0)

/* ==================================================================
 * OUTPUT
 *   // first reduce — NO initial value
 *   1 2
 *   undefined 3
 *
 *   // second reduce — initial value 0
 *   0 1
 *   undefined 2
 *   undefined 3
 *
 * reduce(callback(acc, cur), initialValue?)
 *
 * TWO RULES BEING TESTED
 *
 * 1) Whether you pass an initialValue changes WHERE iteration starts:
 *
 *    NO initialValue:
 *      - acc starts as the FIRST element (arr[0] = 1)
 *      - iteration starts at the SECOND element (index 1)
 *      - callback runs (length - 1) times  -> here 2 times
 *
 *    WITH initialValue (0):
 *      - acc starts as the initialValue (0)
 *      - iteration starts at the FIRST element (index 0)
 *      - callback runs (length) times       -> here 3 times
 *
 * 2) acc is whatever the callback RETURNS each step. This callback has a
 *    block body `{ console.log(a,b) }` with NO `return`, so it returns
 *    `undefined`. That undefined becomes the acc for the next step — which
 *    is why every call after the first shows `undefined` as `a`.
 *
 * TRACE — no initial value:
 *      acc=1 (arr[0]), start at index 1
 *      step1: a=1, b=2 -> log "1 2"        -> returns undefined -> acc=undefined
 *      step2: a=undefined, b=3 -> "undefined 3" -> returns undefined
 *      final result: undefined (not logged)
 *
 * TRACE — initial value 0:
 *      acc=0, start at index 0
 *      step1: a=0, b=1 -> "0 1"            -> returns undefined -> acc=undefined
 *      step2: a=undefined, b=2 -> "undefined 2"
 *      step3: a=undefined, b=3 -> "undefined 3"
 *
 * EDGE-CASE GOTCHA (not shown here but classic):
 *   - [].reduce(fn)        -> THROWS TypeError ("Reduce of empty array with
 *                            no initial value").
 *   - [].reduce(fn, init)  -> returns init, callback never runs.
 *   - [x].reduce(fn)       -> returns x, callback never runs (single elem,
 *                            no initial value).
 *
 * QUICK MENTAL MODEL
 *   - initialValue given  -> acc=init, run on EVERY element.
 *   - no initialValue     -> acc=arr[0], run on elements 1..n-1.
 *   - acc = whatever the callback returns; forget to `return` -> acc becomes
 *     undefined and poisons the rest of the fold.
 *   - empty array + no init -> TypeError.
 * ================================================================== */