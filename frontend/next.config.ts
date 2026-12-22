import type { NextConfig } from 'next';

import { ROUTES } from './src/constants/routes';

const nextConfig: NextConfig = {
  redirects() {
    return [
      {
        source: ROUTES.HOME,
        destination: ROUTES.USERS,
        permanent: false,
      },
    ];
  },
  turbopack: {
    rules: {
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  },
};

export default nextConfig;
