import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  // Only add basePath in production
  ...(isProduction ? {
    basePath: '/souqx',
    assetPrefix: '/souqx/',
  } : {}),
};

export default nextConfig;