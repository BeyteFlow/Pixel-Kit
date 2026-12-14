import path from 'node:path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: path.resolve('.') },
  allowedDevOrigins: ['127.0.0.1'],
};

export default nextConfig;
