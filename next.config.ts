import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: process.env.NEXT_PUBLIC_ASSETS_BASE_URL
      ? (() => {
          const assetUrl = new URL(process.env.NEXT_PUBLIC_ASSETS_BASE_URL);
          return [
            {
              protocol: assetUrl.protocol.slice(0, -1) as "http" | "https",
              hostname: assetUrl.hostname,
              port: assetUrl.port,
              pathname: `${assetUrl.pathname.replace(/\/$/, "")}/**`,
            },
          ];
        })()
      : [],
  },
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
