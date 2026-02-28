import { useDispatch, useSelector } from '@cHooks/use-selector';
import { SetIsAppReady } from '@cStore/modules/global/actions';
import { useRouter } from 'next/router';
import React from 'react';

export const AppCheck = (props: NAppCheck.TProps) => {
  const router = useRouter();

  const dispatch = useDispatch();
  const isAppReady = useSelector((s) => s.global.isAppReady);

  React.useEffect(() => {
    if (!router?.isReady) return;
    if (isAppReady) return;

    dispatch(SetIsAppReady(true));
  }, [router?.isReady]);

  return <>{props?.children}</>;
};

export namespace NAppCheck {
  export type TProps = {
    children: React.ReactNode;
  };
}
