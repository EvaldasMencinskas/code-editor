import { IsNotBrowser } from '@gUtils/check-browser';
import { GetBreakpoint } from '@gUtils/client/breakpoint';
import { Noop } from '@gUtils/noop';
import { END, eventChannel } from 'redux-saga';
import { call, put, take } from 'redux-saga/effects';

import { SetBreakpoint } from '../actions';
import { TSetBreakpoint } from '../types';
import { setOperatingSystemSaga } from './set-operating-system.sagas';

interface IEventChannel {
  screenWidth: number;
  screenHeight: number;
  pageYOffset: number;
  visualViewportWidth: number;
  visualViewportHeight: number;
  breakpoint: G.EBreakpoint | END;
  scrollEvent?: boolean;
}

const createBreakpointChannel = () =>
  eventChannel<IEventChannel>((emitter) => {
    if (IsNotBrowser()) {
      emitter(END);
      return Noop;
    }

    let resizeTimeout: NodeJS.Timeout | null = null;
    let scrollTimeout: NodeJS.Timeout | null = null;

    const detect = () => {
      if (resizeTimeout) {
        clearTimeout(resizeTimeout);
      }

      resizeTimeout = setTimeout(() => {
        window?.requestAnimationFrame?.(() =>
          emitter({
            breakpoint: GetBreakpoint(),
            pageYOffset: window?.pageYOffset,
            screenWidth: window?.innerWidth,
            screenHeight: window?.innerHeight,
            visualViewportWidth: window?.visualViewport?.width || 0,
            visualViewportHeight: window?.visualViewport?.height || 0
          })
        );
      }, 100);
    };
    detect();

    const handleScroll = (_e: any) => {
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }

      scrollTimeout = setTimeout(() => {
        window?.requestAnimationFrame?.(() =>
          emitter({
            scrollEvent: true,
            breakpoint: GetBreakpoint(),
            pageYOffset: window?.pageYOffset,
            screenWidth: window?.innerWidth,
            screenHeight: window?.innerHeight,
            visualViewportWidth: window?.visualViewport?.width || 0,
            visualViewportHeight: window?.visualViewport?.height || 0
          })
        );
      }, 50);
    };

    window?.addEventListener?.('resize', detect);
    window.addEventListener('scroll', handleScroll);

    return () => {
      if (resizeTimeout) {
        clearTimeout(resizeTimeout);
      }
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }
      window?.removeEventListener?.('resize', detect);
      window.removeEventListener('scroll', handleScroll);
    };
  });

export function* breakpointFlowSaga() {
  if (IsNotBrowser()) return;

  const channel = createBreakpointChannel();

  while (true) {
    const payload: IEventChannel = yield take(channel);

    yield put(
      SetBreakpoint({
        breakpoint: payload?.breakpoint as TSetBreakpoint['breakpoint'],
        pageYOffset: payload?.pageYOffset || 0,
        screenWidth: payload?.screenWidth || 0,
        screenHeight: payload?.screenHeight || 0
      })
    );

    if (!payload?.scrollEvent) {
      yield call(setOperatingSystemSaga);
    }
  }
}
