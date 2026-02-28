import { DefaultState as device } from './modules/device/types';
import { DefaultState as global } from './modules/global/types';
import rootReducer from './root-reducer';

export type TStore = ReturnType<typeof rootReducer>;

export const DefaultStore: TStore = {
  device,
  global
};
