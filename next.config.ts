import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep route metadata in the initial document head for every user agent.
  // This avoids crawler/tool variance from streamed metadata on dynamic routes.
  htmlLimitedBots: /.*/,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
    ],
  },
};

export default nextConfig;
