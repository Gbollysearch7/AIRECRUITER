import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    // TODO: Fix type errors and re-enable
    ignoreBuildErrors: true,
  },
  eslint: {
    // TODO: Fix ESLint errors and re-enable
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
