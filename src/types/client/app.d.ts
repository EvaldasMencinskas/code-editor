export {};

export type { AppInitialProps, AppProps } from 'next/app';

export type TExtendedAppInitialProps = G.AppInitialProps<{
  initialReduxState: G.TStore;
}>;

export type TExtendedAppProps = G.AppProps<
  G.TExtendedAppInitialProps['pageProps']
> & {
  Component: G.NextComponentType<
    G.NextPageContext,
    G.Ignored,
    G.TPageDefaultProps
  >;
  err?: G.Ignored;
};
