import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [420, 640, 828, 1080, 1440, 1920, 2560],
    qualities: [75, 85],
    imageSizes: [96, 160, 256],
  },
  experimental: {
    optimizePackageImports: ["gsap"],
  },
};

export default nextConfig;
