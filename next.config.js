/* eslint-disable @typescript-eslint/no-var-requires */
const BuildConstants = require('./src/constants/build/build-constants');

// eslint-disable-next-line no-console
console.log('next.config.js > Build environment:', {
  isDev: BuildConstants?.IsDev,
  ignoreCheckTypes: BuildConstants?.IgnoreCheckTypes
});

/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: BuildConstants.IgnoreCheckTypes
  },
  typescript: {
    ignoreBuildErrors: BuildConstants.IgnoreCheckTypes
  },
  reactStrictMode: true,
  compiler: {
    styledComponents: true
  },
  env: {
    SITE_URL: process.env.SITE_URL
  }
};

module.exports = nextConfig;
