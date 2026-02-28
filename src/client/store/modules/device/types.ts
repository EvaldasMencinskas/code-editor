import { EBreakpoint } from '@gTypes/client/enum-client';

export type TState = {
  pageYOffset: number;
  screenWidth: number;
  screenHeight: number;
  breakpoint: G.EBreakpoint;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  operatingSystem: G.TOperatingSystem;
};

export type TSetBreakpoint = Pick<
  TState,
  'breakpoint' | 'pageYOffset' | 'screenWidth' | 'screenHeight'
>;

export const DefaultState: TState = {
  pageYOffset: 0,
  screenWidth: 0,
  screenHeight: 0,
  breakpoint: EBreakpoint.Small,
  isMobile: true,
  isTablet: false,
  isDesktop: false,
  operatingSystem: 'web'
};
