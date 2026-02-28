import dynamic from 'next/dynamic';
import React from 'react';

import { NLayoutDefault } from './layout-default';

/**
 * Layout only for client render
 */
const LayoutDefault = dynamic<NLayoutDefault.TProps>(
  import('./layout-default').then((m) => m.LayoutDefault),
  { ssr: false }
);

/** Layout */
export const Layout = (props: NLayout.TProps) => {
  if (!props?.layoutSSR) {
    return (
      <LayoutDefault {...props?.propsLayout} {...props?.propsLayoutDefault}>
        {props?.children}
      </LayoutDefault>
    );
  }
};

export namespace NLayout {
  export type TPropsLayout = {
    children: React.ReactNode;

    layoutClassNames?: string[];

    navbarTransparentOnScrollBackground?: boolean;
    navbarTransparentToPageYOffset?: number;

    sidePanelInLayout?: boolean;
  };

  export type TProps = {
    children: JSX.Element;
    layoutSSR?: boolean;
    propsLayout?: Omit<TPropsLayout, 'children'>;
    propsLayoutDefault?: Omit<NLayoutDefault.TProps, 'children'>;
  };
}
