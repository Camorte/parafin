import type { NextConfig } from 'next';

import { dataset, projectId } from './src/sanity/project';

const { SITE_URL, CONTEXT, URL: productionUrl, DEPLOY_PRIME_URL } = process.env;

/** Netlify sets these while building. Previews get their own address. */
const netlifyUrl = CONTEXT === 'production' ? productionUrl : DEPLOY_PRIME_URL;

const nextConfig: NextConfig = {
  env: { SITE_URL: SITE_URL || netlifyUrl || 'http://localhost:3333' },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        pathname: `/images/${projectId}/${dataset}/**`,
      },
    ],
  },
};

export default nextConfig;
