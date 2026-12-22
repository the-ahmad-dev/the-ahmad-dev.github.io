import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages (user site served from the domain root).
 * - `output: "export"` emits plain HTML/CSS/JS to `out/`.
 * - `trailingSlash` emits `route/index.html`, which Pages serves cleanly.
 * - `images.unoptimized` is required because there is no image server.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
