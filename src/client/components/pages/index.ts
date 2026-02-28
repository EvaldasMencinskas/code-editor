import dynamic from 'next/dynamic';

export const PageCodeEditor = dynamic<any>(
  import('./page-code-editor').then((m) => m.PageCodeEditor)
);
