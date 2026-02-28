import { useStore } from '@cStore/configure-store';
import React from 'react';
import { Provider } from 'react-redux';

export const ReduxProvider = (props: NReduxProvider.TProps) => {
  const store = useStore(props?.initialReduxState);

  return <Provider store={store}>{props?.children}</Provider>;
};

export default ReduxProvider;

export namespace NReduxProvider {
  export type TProps = {
    children: React.ReactNode;
    initialReduxState: G.TExtendedAppProps['pageProps']['initialReduxState'];
  };
}
