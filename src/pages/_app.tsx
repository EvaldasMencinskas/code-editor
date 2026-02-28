import '@cStyles/global-styles/global-fonts.css';
import '@cStyles/global-styles/global-styles.css';
import '@cStyles/global-styles/global-scrollbar.css';
import '@cStyles/global-styles/global-modal.css';

import { AppHead } from '@cComponents/layout/app-head';
import { AppCheck } from '@cComponents/utils/hoc/app-check';
import { ReduxProvider } from '@cComponents/utils/hoc/redux-provider';
import { ThemeProviderStyledComponents } from '@cComponents/utils/hoc/theme-provider-styled-components';
import React from 'react';

const App = (props: G.TExtendedAppProps) => {
  return (
    <>
      <AppCheck>
        <ThemeProviderStyledComponents>
          <AppHead />

          <props.Component
            {...(props?.pageProps as G.Ignored)}
            err={props?.err}
          />
        </ThemeProviderStyledComponents>
      </AppCheck>
    </>
  );
};

const _app = (props: G.TExtendedAppProps) => {
  const pageProps = props?.pageProps;

  return (
    <>
      <ReduxProvider initialReduxState={pageProps?.initialReduxState}>
        <App {...props} />
      </ReduxProvider>
    </>
  );
};

export default _app;
