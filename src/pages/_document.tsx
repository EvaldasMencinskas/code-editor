import { FontsLinksArr } from '@cStyles/global-fonts/fonts-links';
import Document, {
  DocumentContext,
  DocumentInitialProps,
  Head,
  Html,
  Main,
  NextScript
} from 'next/document';
import React from 'react';
import { ServerStyleSheet } from 'styled-components';

export default class MyDocument extends Document {
  static async getInitialProps(
    ctx: DocumentContext
  ): Promise<DocumentInitialProps> {
    const sheet = new ServerStyleSheet();
    const originalRenderPage = ctx.renderPage;

    try {
      ctx.renderPage = () =>
        (originalRenderPage as any)({
          enhanceApp: (App: any) => (props: any) =>
            sheet.collectStyles(React.createElement(App, props))
        });

      const initialProps = await Document.getInitialProps(ctx);

      return {
        ...initialProps,
        styles: [initialProps.styles, sheet.getStyleElement()]
      } as DocumentInitialProps;
    } finally {
      sheet.seal();
    }
  }

  render() {
    return (
      <Html>
        <Head>
          {' '}
          {FontsLinksArr?.map?.((font, index) => {
            return (
              <link
                key={index}
                rel="preload"
                href={font?.from}
                as="font"
                type="font/ttf"
                crossOrigin="anonymous"
              />
            );
          })}
        </Head>

        <body>
          <Main />

          <NextScript />
        </body>
      </Html>
    );
  }
}
