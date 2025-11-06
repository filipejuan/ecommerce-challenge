import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 80, 100],
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      new URL("https://github.com/**"),
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "3333",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "3333",
      },
    ],
  },
};

export default nextConfig;
