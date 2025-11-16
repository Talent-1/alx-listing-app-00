// next.config.js

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  images: {
    // Add any domains here where your images are hosted.
    // In your case, this is required for the mock 'example.com' URLs to work.
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'example.com',
        port: '',
        pathname: '/**',
      },
      // You should also add 'unsplash.com' for the HERO_BACKGROUND_IMAGE
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
    // The deprecated 'domains' property is still functional in older Next.js versions but
    // 'remotePatterns' is the modern and recommended approach.
    // domains: ['example.com', 'images.unsplash.com'], 
  },
};

export default nextConfig;