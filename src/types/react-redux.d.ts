import 'react-redux';

export {};

declare module 'react-redux' {
  export interface TypedUseSelectorHook<TState = G.TStore> {
    <TSelected>(
      selector: (state: TState) => TSelected,
      equalityFn?: (left: TSelected, right: TSelected) => boolean
    ): TSelected;
  }
}
