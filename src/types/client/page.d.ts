export {};

export type {
  GetServerSideProps,
  GetServerSidePropsContext,
  GetServerSidePropsResult,
  GetStaticPaths,
  GetStaticPathsContext,
  GetStaticPathsResult,
  GetStaticProps,
  GetStaticPropsContext,
  GetStaticPropsResult,
  NextComponentType,
  NextPage,
  NextPageContext
} from 'next/types';

export type TSEOMetaDefault = {
  imgSize?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaImage?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: string;
  ogUrl?: string;
  ogSiteName?: string;
  ogImage?: string;
  ogImageWidth?: string;
  ogImageHeight?: string;
  facebookPixel?: string;
};

export type TPageDefaultProps<T = {}> = {
  pageSeo: G.TSEOMetaDefault;
} & T;

export type TExtendedNextPageProps<T = {}> = G.NextPage<
  G.TPageDefaultProps<T>
> & { whyDidYouRender?: boolean };

export type TGetStaticProps = G.GetStaticProps;
export type TGetStaticPropsContext = GetStaticPropsContext;
export type TGetStaticPropsResult<P = G.Ignored> = G.GetStaticPropsResult<P>;

export type TGetStaticPaths = G.GetStaticPaths;
export type TGetStaticPathsContext = GetStaticPathsContext;
export type TGetStaticPathsResult<P = G.Ignored> = G.GetStaticPathsResult<P>;

export type TGetServerSideProps = G.GetServerSideProps;
export type TGetServerSidePropsContext = G.GetServerSidePropsContext;
export type TGetServerSidePropsResult<P = G.Ignored> =
  G.GetServerSidePropsResult<P>;

export type TPageParams = {
  // lang?: G.TDefaultLocales;
  /** searchValue */
  sV?: string;
  /** page */
  p?: number;
  /** pageSize */
  pS?: number;
};
