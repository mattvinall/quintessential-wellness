import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
  distDir: process.env.NODE_ENV === 'production' ? 'out' : '.next',
  poweredByHeader: false,
};
export default config;
