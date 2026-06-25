const obj = {
  a: 1,
  b: function() {
    console.log(this.a)
  },
  c() {
    console.log(this.a)
  },
  d: () => {
    console.log(this.a)
  },
  e: (function() {
    return () => {
      console.log(this.a);
    }
  })(),
  f: function() {
    return () => {
      console.log(this.a);
    }
  }
}



console.log(obj.a)

obj.b();
(obj.b)()

const b = obj.b
b()

obj.b.apply({a: 2})

obj.c()
obj.d();

(obj.d)()

obj.d.apply({a:2})
obj.e();

(obj.e)()

obj.e.call({a:2})
obj.f()();

(obj.f())()
obj.f().call({a:2})

/* ==================================================================
 * OUTPUT (obj.a = 1; top-level `this` is module.exports/window, so
 *         this.a there is undefined)
 *
 *   console.log(obj.a)        -> 1
 *   obj.b()                   -> 1
 *   (obj.b)()                 -> 1
 *   b()        (b = obj.b)    -> undefined
 *   obj.b.apply({a: 2})       -> 2
 *   obj.c()                   -> 1
 *   obj.d()                   -> undefined
 *   (obj.d)()                 -> undefined
 *   obj.d.apply({a:2})        -> undefined
 *   obj.e()                   -> undefined
 *   (obj.e)()                 -> undefined
 *   obj.e.call({a:2})         -> undefined
 *   obj.f()()                 -> 1
 *   (obj.f())()               -> 1
 *   obj.f().call({a:2})       -> 1
 *
 * TWO CORE RULES
 *   Regular function: `this` = HOW it's called (the call site).
 *     obj.fn()        -> this = obj
 *     fn()            -> this = global/window (non-strict) / undefined (strict)
 *     fn.call/apply(x)-> this = x
 *   Arrow function: NO own `this`. Captures `this` from where it was DEFINED
 *     (lexical) and IGNORES the call site AND call/apply/bind.
 *
 * --- b: regular function ---
 *   obj.b()            method call           -> this = obj   -> 1
 *   (obj.b)()          parens don't detach   -> still method -> 1
 *   const b = obj.b; b()  detached to a var  -> standalone   -> this = global
 *                                                -> global.a undefined -> undefined
 *   obj.b.apply({a:2}) explicit this         -> this = {a:2} -> 2
 *
 * --- c: shorthand method (same as a regular function) ---
 *   obj.c()            method call           -> this = obj   -> 1
 *
 * --- d: ARROW defined on the object literal ---
 *   Its `this` is the top-level scope (object literals don't create scope),
 *   NOT obj. So always undefined, and call/apply can't change it.
 *   obj.d()                 -> undefined
 *   (obj.d)()               -> undefined
 *   obj.d.apply({a:2})      -> undefined   (arrow ignores apply)
 *
 * --- e: arrow returned by an IIFE that ran at definition time ---
 *   The IIFE (function(){...})() was called STANDALONE, so its `this` was the
 *   global/top-level scope; the arrow captured THAT. obj is never involved.
 *   obj.e()                 -> undefined
 *   (obj.e)()               -> undefined
 *   obj.e.call({a:2})       -> undefined   (arrow ignores call)
 *
 * --- f: regular function that RETURNS an arrow ---
 *   obj.f() runs as a method, so inside f `this` = obj; the returned arrow
 *   captures THAT obj. The arrow then prints obj.a = 1, no matter how it's
 *   called or rebound.
 *   obj.f()()               -> 1
 *   (obj.f())()             -> 1
 *   obj.f().call({a:2})     -> 1           (arrow ignores call -> still obj)
 *
 * THE CONTRASTS THAT MATTER
 *   - b()  vs  obj.b():  detaching a regular fn to a bare call loses `this`.
 *   - d/e (undefined) vs f (1): an arrow defined at top level / in a
 *     standalone IIFE captures the WRONG this; an arrow created INSIDE a
 *     method (f) captures obj. WHERE the arrow is defined decides everything.
 *   - call/apply work on b (regular) but are NO-OPS on d/e/f (arrows).
 *
 * QUICK MENTAL MODEL
 *   - Regular fn: look at the CALL SITE (dot before it? bare? call/apply?).
 *   - Arrow fn: look at where it was WRITTEN; call site & call/apply are ignored.
 *   - Wrapping in (parens) does NOT detach a method call.
 *   - Assigning a method to a variable DOES detach it -> bare call -> global.
 * ================================================================== */
