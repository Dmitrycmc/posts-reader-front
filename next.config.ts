import type { NextConfig } from "next";

// No route matches this path, so anything rewritten to it gets the 404 page.
const NOT_FOUND_PATH = "/_not-found-internal";

// No Content-Security-Policy: Next.js needs a separate script setup for it.
const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  // The public URL format is also defined in src/lib/routes.ts; the two must be
  // kept in sync by hand. The id is validated in code (parsePostId), so the
  // pattern here is intentionally wide.
  async rewrites() {
    return {
      // Blocks direct access to the internal routes. These rules see only the
      // incoming URL, not the paths produced by the afterFiles rewrites.
      beforeFiles: [{ source: "/posts/:path*", destination: NOT_FOUND_PATH }],
      afterFiles: [
        { source: "/post-:id(\\d+)", destination: "/posts/:id" },
        {
          source: "/post-:id(\\d+)-comments",
          destination: "/posts/:id/comments",
        },
      ],
    };
  },
};

export default nextConfig;
