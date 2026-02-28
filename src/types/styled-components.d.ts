export {};

declare module 'styled-components' {
  export interface DefaultTheme {
    isAppReady: boolean;
    cssVars: {
      screenWidth: number;
      screenHeight: number;
      layoutWidth: number;
      pagePaddingSide: number;
    };
  }
}
