import { combineReducers } from 'redux';

import device from './modules/device/reducer';
import global from './modules/global/reducer';

const rootReducer = combineReducers({
  device,
  global
});

export default rootReducer;
