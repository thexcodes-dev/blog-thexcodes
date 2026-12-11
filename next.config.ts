import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "media.graphassets.com" },
      { protocol: "https", hostname: "**.graphassets.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async redirects() {
    return [
      { source: "/session/:slug", destination: "/pt/blog", permanent: true },
      { source: "/teacher/:slug", destination: "/pt/about", permanent: true },
    ];
  },
};

export default nextConfig;
