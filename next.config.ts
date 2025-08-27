import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{
      hostname: "picsum.photos",
    }],
  },
  experimental: {
    viewTransition: true,
  },
};

export default nextConfig;
