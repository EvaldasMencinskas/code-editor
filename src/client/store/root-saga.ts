import { all, fork } from 'redux-saga/effects';

import device from './modules/device/sagas';
import global from './modules/global/sagas';

function* rootSaga() {
  yield all([fork(device), fork(global)]);
}

export default rootSaga;
