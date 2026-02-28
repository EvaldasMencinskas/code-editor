export {};

/* eslint-disable prettier/prettier */
export type TDictionary<T> = Record<number | string, T>;
export type Ignored = any;
export type Promisable<T> = T | PromiseLike<T>;
export type DeepPartial<T extends object> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};
/* eslint-enable prettier/prettier */
