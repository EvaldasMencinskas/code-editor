export function Omit<T extends object, K extends [...Array<keyof T>]>(
  value: T,
  ...keys: K
): { [R in Exclude<keyof T, K[number]>]: T[R] } {
  value = { ...value };
  keys.forEach((key) => {
    delete value[key];
  });
  return value;
}
