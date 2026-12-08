import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages.
 *
 * GitHub Pages serves project sites from a sub-path (/<repo>), so the base
 * path is injected at build time through NEXT_PUBLIC_BASE_PATH (the deploy
 * workflow sets it from actions/configure-pages). Locally it is empty, so the
 * site runs at the domain root.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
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
