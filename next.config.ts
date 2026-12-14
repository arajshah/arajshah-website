// This is the Next.js configuration
// for the site.
import type { NextConfig } from 'next';
const config: NextConfig = {
  poweredByHeader: false,
  ...(process.env.GITHUB_PAGES === 'true' ? {
    output: 'export',
    images: { unoptimized: true },
  } : {}),
  turbopack: { root: process.cwd() },
};
export default config;
