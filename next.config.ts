import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
    resolveAlias: {
      "@tokens": "./tokens",
    },
  },
};

export default nextConfig;
