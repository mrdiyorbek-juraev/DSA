type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false;

type Includes<U extends any[], X> =
  U extends [infer First, ...infer Rest]
    ? Equal<First, X> extends true
      ? true
      : Includes<Rest, X>
    : false;

type Unique<T extends any[], R extends any[] = []> =
  T extends [infer First, ...infer Rest]
    ? Includes<R, First> extends true
      ? Unique<Rest, R>
      : Unique<Rest, [...R, First]>
    : R;
