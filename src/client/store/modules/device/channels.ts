import { IsNotBrowser } from '@gUtils/check-browser';
import { Noop } from '@gUtils/noop';
import { END, eventChannel } from 'redux-saga';

export const CreateNetworkChannel = () =>
  eventChannel((emitter) => {
    if (IsNotBrowser()) {
      emitter(END);
      return Noop;
    }

    window.addEventListener('online', emitter);
    window.addEventListener('offline', emitter);

    return () => {
      window.removeEventListener('online', emitter);
      window.removeEventListener('offline', emitter);
    };
  });
