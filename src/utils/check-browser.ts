export const IsNotBrowser = () => {
  return !!(
    typeof window === 'undefined' ||
    localStorage === undefined ||
    typeof localStorage === 'undefined'
  );
};

export const IsBrowser = () => {
  return !!(
    typeof window !== 'undefined' &&
    localStorage !== undefined &&
    typeof localStorage !== 'undefined'
  );
};
