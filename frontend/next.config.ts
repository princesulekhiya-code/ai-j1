import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    dirs: ["src"],
  },
  turbopack: {
    root: ".",
  },
  allowedDevOrigins: ["192.168.1.47", "192.168.1.48"],
};

export default nextConfig;
