import { useSelector } from '@cHooks/use-selector';
import {
  LAYOUT_WIDTH,
  PAGE_PADDING_SIDE_DESKTOP,
  PAGE_PADDING_SIDE_MOBILE,
  PAGE_PADDING_SIDE_TABLET
} from '@gConstants/client/client-constants';
import { EBreakpoint } from '@gTypes/client/enum-client';
import React from 'react';
import { DefaultTheme, ThemeProvider } from 'styled-components';

export const ThemeProviderStyledComponents = (
  props: NThemeProviderStyledComponents.TProps
) => {
  /* eslint-disable prettier/prettier */
  const isAppReady = useSelector((s) => s.global.isAppReady);
  const breakpoint = useSelector((s) => s.device.breakpoint);
  const screenWidth = useSelector((s) => s.device.screenWidth);
  const screenHeight = useSelector((s) => s.device.screenHeight);
  /* eslint-enable prettier/prettier */

  const cssVars = React.useMemo(() => {
    const varDic: DefaultTheme['cssVars'] = {
      screenHeight,
      screenWidth,
      layoutWidth: LAYOUT_WIDTH,
      pagePaddingSide: PAGE_PADDING_SIDE_DESKTOP
    };

    /**
     * Auto navbar, footer height
     * Use only on client side, when ssr is done
     */
    if (
      breakpoint === EBreakpoint.ExtraLarge ||
      breakpoint === EBreakpoint.Large ||
      breakpoint === EBreakpoint.Medium
    ) {
      varDic.pagePaddingSide = PAGE_PADDING_SIDE_DESKTOP;
    } else if (breakpoint === EBreakpoint.Tablet) {
      varDic.pagePaddingSide = PAGE_PADDING_SIDE_TABLET;
    } else if (
      breakpoint === EBreakpoint.Small ||
      breakpoint === EBreakpoint.ExtraSmall
    ) {
      varDic.pagePaddingSide = PAGE_PADDING_SIDE_MOBILE;
    } else {
      varDic.pagePaddingSide = PAGE_PADDING_SIDE_DESKTOP;
    }

    return varDic;
  }, [breakpoint, screenHeight, screenWidth]);

  return (
    // @ts-ignore
    <ThemeProvider
      theme={{
        cssVars,
        isAppReady
      }}
    >
      {props?.children}
    </ThemeProvider>
  );
};

export namespace NThemeProviderStyledComponents {
  export type TProps = {
    children: React.ReactNode;
  };
}
