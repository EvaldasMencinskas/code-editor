import { createActionCreator as action } from '@reduxify/utils';

import { TSetBreakpoint, TState as ST } from './types';

/* eslint-disable prettier/prettier */
/* Reducer actions */
export const SetBreakpoint = action<TSetBreakpoint>('device.set_breakpoint');
export const SetWindowScroll = action<{ pageYOffset: number }>(
  'device.set_window_scroll'
);
export const SetOperatingSystem = action<ST['operatingSystem']>(
  'device.set_operating_system'
);
