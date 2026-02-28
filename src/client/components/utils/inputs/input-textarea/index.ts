import dynamic from 'next/dynamic';

import { NInputTextarea } from './input-textarea';

export const InputTextarea = dynamic<NInputTextarea.TProps>(
  import('./input-textarea').then((m) => m.InputTextarea)
);
