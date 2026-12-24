import type { NextConfig } from "next";
import { mediaConfig } from "./src/config/media";

// `has` values are regular expressions, matched against the lowercased hostname.
const mediaHostPattern = mediaConfig.host.toLowerCase().replaceAll(".", "\\.");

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
