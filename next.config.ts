import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    // next/image only opens pictures from these websites.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" }, // homepage photos
      { protocol: "https", hostname: "i.ibb.co" }, // photos uploaded with imgbb
    ],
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
