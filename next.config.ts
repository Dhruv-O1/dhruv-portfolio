import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Do not tell visitors which framework runs the site (no X-Powered-By header).
  poweredByHeader: false,
  // Easter egg for people who read the Network tab. See DESIGN.md ("Easter eggs").
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "x-built-by", value: "Dhruv Vaishnav" },
          { key: "x-hiring", value: "open to roles from Feb 2027" },
          // Security headers (Modern Web Guidance: security). The site is never framed, loads no
          // plugins, and uses no camera, microphone or location. A script-src policy with nonces
          // would make every page dynamic, so it is left out for now.
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'; object-src 'none'; base-uri 'none'" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
