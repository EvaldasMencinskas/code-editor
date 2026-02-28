import dynamic from 'next/dynamic';

export const AppHead = dynamic<G.Ignored>(
  import('./app-head').then((m) => m.AppHead)
);
