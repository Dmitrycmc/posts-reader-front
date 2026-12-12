import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // The public URL format is also defined in src/lib/routes.ts; the two are
  // kept in sync by next.config.test.ts. The id is validated in code
  // (parsePostId), so the pattern here is intentionally wide.
  async rewrites() {
    return [
      { source: "/post-:id(\\d+)", destination: "/posts/:id" },
      {
        source: "/post-:id(\\d+)-comments",
        destination: "/posts/:id/comments",
      },
    ];
  },
};

export default nextConfig;
