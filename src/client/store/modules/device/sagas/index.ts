import { all, fork } from 'redux-saga/effects';

import { breakpointFlowSaga } from './breakpoint-flow.sagas';

export default function* rootSaga() {
  yield all([fork(breakpointFlowSaga)]);
}
