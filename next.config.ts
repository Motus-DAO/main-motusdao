import type { NextConfig } from "next";
import { COMMUNITY_PATH } from "./lib/site";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/comunidad",
        destination: COMMUNITY_PATH,
        permanent: false,
      },
      {
        source: "/inversores",
        destination: COMMUNITY_PATH,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
