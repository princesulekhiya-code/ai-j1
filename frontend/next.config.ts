import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    dirs: ["src"],
  },
  allowedDevOrigins: ["192.168.1.47"],
};

export default nextConfig;
