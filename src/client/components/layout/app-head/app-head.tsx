/* eslint-disable react/no-array-index-key */
import Head from 'next/head';
import { useRouter } from 'next/router';
import React from 'react';

const CustomPageSeoRoutesArr: string[] = [''];

export const AppHead = () => {
  const router = useRouter();

  let showDefaultPageSeo = true;

  if (CustomPageSeoRoutesArr?.includes(router?.pathname)) {
    showDefaultPageSeo = false;
  }

  return (
    <>
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=5"
        />
      </Head>

      {showDefaultPageSeo}
    </>
  );
};
