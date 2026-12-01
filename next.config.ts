import type { NextConfig } from "next";
import {
  COMMUNITY_PATH,
  PROFESSIONALS_PATH,
  USERS_PATH,
} from "./lib/site";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/para-ti",
        destination: USERS_PATH,
        permanent: false,
      },
      {
        source: "/usuarios",
        destination: USERS_PATH,
        permanent: false,
      },
      {
        source: "/profesionales",
        destination: PROFESSIONALS_PATH,
        permanent: false,
      },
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
