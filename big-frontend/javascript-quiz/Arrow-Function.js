// This is a JavaScript Quiz from BFE.dev

const obj = {
  dev: 'bfe',

  a: function() {
    return this.dev
  },

  b() {
    return this.dev 
  },

  c: () => {
    return this.dev
  },

  d: function() {
    return (() => {
      return this.dev
    })() 
  },

  e: function() {
    return this.b()
  },

  f: function() {
    return this.b
  },

  g: function() {
    return this.c()
  },

  h: function() {
    return this.c
  },

  i: function() {
    return () => {
      return this.dev 
    }
  }
}

console.log(obj.a()) //"bfe"
console.log(obj.b()) //"bfe"
console.log(obj.c()) //undefined
console.log(obj.d()) //"bfe"  
console.log(obj.e()) //"bfe"
console.log(obj.f()()) //undefined  (NOT "bfe" — see explanation for f below)
console.log(obj.g()) //undefined
console.log(obj.h()()) //undefined
console.log(obj.i()()) //"bfe"

/* ==================================================================
 * OUTPUT
 *   a -> "bfe"      d -> "bfe"      g -> undefined
 *   b -> "bfe"      e -> "bfe"      h -> undefined
 *   c -> undefined  f -> undefined  i -> "bfe"
 *
 * THE TWO RULES THAT EXPLAIN EVERYTHING
 *
 *   Regular function: `this` is decided by HOW it's CALLED (the call site).
 *     - obj.fn()  -> this = obj        (method call)
 *     - fn()      -> this = global/window in non-strict, undefined in strict
 *                    (standalone call — no receiver)
 *
 *   Arrow function: has NO own `this`. It permanently captures `this` from
 *     the ENCLOSING scope WHERE IT WAS DEFINED (lexical), and ignores how
 *     it's called. Re-binding (.call/.bind) has no effect on it.
 *
 *   Note on top-level `this`: at module/script top level `this` is NOT obj
 *     (it's module.exports `{}` in Node, or `window` in the browser), so
 *     `this.dev` there is `undefined`.
 *
 * LINE BY LINE
 *   a: regular fn, called as obj.a()  -> this = obj            -> "bfe"
 *   b: shorthand method (= regular fn), obj.b() -> this = obj  -> "bfe"
 *   c: ARROW defined right on the object literal. Its `this` is the
 *      top-level scope (NOT obj — object literals don't create scope),
 *      so this.dev is undefined.                               -> undefined
 *   d: regular fn d -> this = obj; inside, an arrow IIFE captures d's
 *      `this` (obj).                                            -> "bfe"
 *   e: regular fn -> this = obj; returns this.b() — b is invoked as a
 *      METHOD (this.b()), so its this = obj.                    -> "bfe"
 *   f: regular fn -> this = obj; returns this.b WITHOUT calling it.
 *      Then obj.f()() invokes that bare function with NO receiver, so
 *      this = global (non-strict) -> global.dev is undefined.   -> undefined
 *      (Contrast with e: e CALLS it as a method; f detaches it first.)
 *   g: regular fn -> this = obj; returns this.c() — but c is an ARROW,
 *      so its this is still the top-level scope no matter how it's called.
 *                                                               -> undefined
 *   h: returns this.c (the arrow) then calls it standalone; same as g —
 *      the arrow's lexical this (top level) wins.               -> undefined
 *   i: regular fn i -> this = obj; returns an arrow CREATED INSIDE i, so
 *      it captures obj. Even called standalone as obj.i()(), the arrow
 *      already locked onto obj.                                 -> "bfe"
 *
 * THE THREE CONTRASTS WORTH MEMORIZING
 *   e vs f : same function b, but e CALLS it as a method (this=obj) while
 *            f returns it detached and calls it bare (this=global). HOW you
 *            call a regular function is everything.
 *   c vs i : both arrows, but c is defined at the TOP LEVEL (captures the
 *            module/window this) while i's arrow is defined INSIDE a method
 *            where this=obj. WHERE an arrow is defined is everything.
 *   g/h    : calling an arrow as a "method" (this.c()) does NOT give it obj;
 *            arrows never take `this` from the call site.
 * ================================================================== */