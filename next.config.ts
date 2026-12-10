import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Let the dev server accept HMR/asset requests when the site is opened via 127.0.0.1
  allowedDevOrigins: ["127.0.0.1"],
  async redirects() {
    // Old addresses. Temporary until launch; make them permanent then.
    const old: [string, string][] = [
      ["/products", "/learning-hub"],
      ["/build", "/services"],
      ["/company", "/about"],
      ["/company/:slug", "/about/:slug"],
      ["/team", "/about"],
      ["/team/:slug([^./]+)", "/about/:slug"], // not the photos in /public/team
      ["/hello", "/contact"],
    ];
    return old.map(([source, destination]) => ({ source, destination, permanent: false }));
  },
  turbopack: {
    // Pin the root to this project (a stray package-lock.json in the home folder confused auto-detection)
    root: path.join(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
