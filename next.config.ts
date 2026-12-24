import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the root so lock files in parent folders are ignored.
  turbopack: { root: import.meta.dirname },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
