import { createActionCreator as action } from '@reduxify/utils';

import { TState as ST } from './types';

/* eslint-disable prettier/prettier */
/* Reducer actions */
export const SetIsAppReady = action<ST['isAppReady']>(
  'global.set_is_app_ready'
);
