import {
  CLASS_NAME_LAYOUT,
  CLASS_NAME_MAIN,
  CLASS_NAME_MAIN_INNER,
  CLASS_NAME_MAIN_INNER_INNER,
  ID_LAYOUT,
  ID_MAIN
} from '@gConstants/client/client-constants';
import { JoinClasses } from '@gUtils/client/join-classes';
import React from 'react';
import styled from 'styled-components';

import { NLayout } from './layout';
import { CSSLayout, NCSSLayout } from './styles';

export const LayoutDefault = (props: NLayoutDefault.TProps) => {
  const { layoutClassNames = [''] } = props;

  /* eslint-enable prettier/prettier */

  const classNames = [...layoutClassNames]?.filter?.((v) => v);

  return (
    <ContainerLayoutDefault
      id={ID_LAYOUT}
      className={JoinClasses(CLASS_NAME_LAYOUT, ...classNames)}
      classNames={classNames}
    >
      <main
        id={ID_MAIN}
        className={JoinClasses(CLASS_NAME_MAIN, ...classNames)}
      >
        <div className={CLASS_NAME_MAIN_INNER}>
          <div className={CLASS_NAME_MAIN_INNER_INNER}>{props?.children}</div>
        </div>
      </main>
    </ContainerLayoutDefault>
  );
};

export namespace NLayoutDefault {
  export type TProps = NLayout.TPropsLayout;

  export type TStyle = NCSSLayout.TStyle;
}

const ContainerLayoutDefault = styled.div<NLayoutDefault.TStyle>`
  ${CSSLayout}
`;
