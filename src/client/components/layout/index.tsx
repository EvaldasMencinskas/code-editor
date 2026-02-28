import dynamic from 'next/dynamic';

import { NLayout } from './layout';

export const Layout = dynamic<NLayout.TProps>(
  import('./layout').then((m) => m.Layout)
);
