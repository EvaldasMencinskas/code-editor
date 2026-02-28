import dynamic from 'next/dynamic';

import { NButton } from './button';

export const Button = dynamic<NButton.TProps>(
  import('./button').then((m) => m.Button)
);
