import { IsNotBrowser } from '@gUtils/check-browser';
import { CheckOS } from '@gUtils/client/check-os';
import { put } from 'redux-saga/effects';

import { SetOperatingSystem } from '../actions';

export function* setOperatingSystemSaga() {
  if (IsNotBrowser()) return;

  const os = CheckOS();

  try {
    let osActive: G.TOperatingSystem = 'web';
    if (os?.mobileAndroid) osActive = 'android';
    if (os?.mobileWin) osActive = 'winMobile';
    if (os?.mobileShittyIos) osActive = 'iOS';

    yield put(SetOperatingSystem(osActive));
  } catch (error: any) {
    console.error('setOperatingSystemSaga > ERROR:', error?.toString?.());
  }
}
