import type { NextConfig } from 'next';

const { SITE_URL, CONTEXT, URL: productionUrl, DEPLOY_PRIME_URL } = process.env;

/** Netlify sets these while building. Previews get their own address. */
const netlifyUrl = CONTEXT === 'production' ? productionUrl : DEPLOY_PRIME_URL;

const nextConfig: NextConfig = {
  env: { SITE_URL: SITE_URL || netlifyUrl || 'http://localhost:3000' },
  images: { formats: ['image/avif', 'image/webp'] },
};

export default nextConfig;
