import { EBreakpoint } from '@gTypes/client/enum-client';
import { createReducer as reducer, reduce, set } from '@reduxify/utils';
import { combineReducers } from 'redux';

import * as A from './actions';
import { DefaultState as ds, TState as ST } from './types';

/* eslint-disable prettier/prettier */
export default combineReducers<ST>({
  pageYOffset: reducer<ST['pageYOffset']>(
    ds.pageYOffset,
    reduce(A.SetBreakpoint, (s, { payload: pl }) => pl?.pageYOffset),
    reduce(A.SetWindowScroll, (s, { payload: pl }) => pl?.pageYOffset)
  ),
  screenWidth: reducer<ST['screenWidth']>(
    ds.screenWidth,
    reduce(A.SetBreakpoint, (s, { payload: pl }) => pl?.screenWidth)
  ),
  screenHeight: reducer<ST['screenHeight']>(
    ds.screenHeight,
    reduce(A.SetBreakpoint, (s, { payload: pl }) => pl?.screenHeight)
  ),
  breakpoint: reducer<ST['breakpoint']>(
    ds.breakpoint,
    reduce(A.SetBreakpoint, (s, { payload: pl }) => pl?.breakpoint)
  ),
  isMobile: reducer<ST['isMobile']>(
    ds.isMobile,
    reduce(
      A.SetBreakpoint,
      (s, { payload: pl }) =>
        EBreakpoint.ExtraSmall === pl?.breakpoint ||
        EBreakpoint.Small === pl?.breakpoint
    )
  ),
  isTablet: reducer<ST['isTablet']>(
    ds.isTablet,
    reduce(
      A.SetBreakpoint,
      (s, { payload: pl }) => EBreakpoint.Tablet === pl?.breakpoint
    )
  ),
  isDesktop: reducer<ST['isDesktop']>(
    ds.isDesktop,
    reduce(
      A.SetBreakpoint,
      (s, { payload: pl }) =>
        EBreakpoint.Medium === pl?.breakpoint ||
        EBreakpoint.Large === pl?.breakpoint ||
        EBreakpoint.ExtraLarge === pl?.breakpoint
    )
  ),
  operatingSystem: reducer<ST['operatingSystem']>(
    ds.operatingSystem,
    reduce(A.SetOperatingSystem, set)
  )
});
