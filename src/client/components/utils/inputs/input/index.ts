import dynamic from 'next/dynamic';

import { NInput } from './input';

export const Input = dynamic<NInput.TProps>(
  import('./input').then((m) => m.Input)
);
