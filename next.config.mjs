import path from 'node:path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: path.resolve('.') },
  allowedDevOrigins: ['127.0.0.1'],
  // /public files aren't content-hashed, so a week is the honest ceiling here.
  async headers() {
    return [
      {
        source: '/assets/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }],
      },
      {
        source: '/mark.svg',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }],
      },
    ];
  },
};

export default nextConfig;
