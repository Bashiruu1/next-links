import type { NextConfig } from "next";
import { mediaConfig } from "./src/config/media";

// `has` values are regular expressions, matched against the lowercased hostname.
// This matches the configured subdomain on any domain.
const mediaHostPattern = `${mediaConfig.subdomain.toLowerCase()}\\..+`;

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      // Must be beforeFiles: otherwise the home page matches "/" first.
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "host", value: mediaHostPattern }],
          destination: "/media",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
