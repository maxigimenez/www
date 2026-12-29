import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hosts that may open the dev server, e.g. DEV_ORIGIN=192.168.1.20
  allowedDevOrigins: process.env.DEV_ORIGIN ? [process.env.DEV_ORIGIN] : [],
  async redirects() {
    return [{ source: '/blog', destination: '/', permanent: true }];
  },
};

export default nextConfig;
