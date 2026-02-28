import dynamic from 'next/dynamic';

import { InputSelect as Main, NInputSelect } from './input-select';

export const InputSelect = dynamic<NInputSelect.TProps>(
  import('./input-select').then((m) => m.InputSelect)
) as typeof Main;
