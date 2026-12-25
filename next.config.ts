import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    const apiOrigin = new URL(process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001").origin;
    const assetsOrigin = process.env.NEXT_PUBLIC_ASSETS_BASE_URL
      ? new URL(process.env.NEXT_PUBLIC_ASSETS_BASE_URL).origin
      : "'self'";
    const csp = `default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self' https://checkout.stripe.com https://clerk.accounts.dev https://*.clerk.accounts.dev; script-src 'self' https://js.stripe.com https://clerk.accounts.dev https://*.clerk.accounts.dev https://*.clerk.dev; style-src 'self' https://fonts.googleapis.com; img-src 'self' data: blob: ${assetsOrigin} https://img.clerk.com https://images.clerk.dev; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' ${apiOrigin} https://clerk.accounts.dev https://*.clerk.accounts.dev https://*.clerk.dev https://api.stripe.com https://m.stripe.network wss://*.clerk.accounts.dev; frame-src https://*.stripe.com https://clerk.accounts.dev https://*.clerk.accounts.dev;`;
    const base = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value:
          'camera=(), microphone=(), geolocation=(), payment=(self "https://checkout.stripe.com")',
      },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Content-Security-Policy-Report-Only", value: csp },
    ];
    return [
      { source: "/:path*", headers: base },
      { source: "/download/:path*", headers: [{ key: "Referrer-Policy", value: "no-referrer" }] },
    ];
  },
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
