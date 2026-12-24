import type { NextConfig } from "next";
import { mediaConfig } from "./src/config/media";

// `has` values are regular expressions, matched against the lowercased hostname.
// This matches the configured subdomain on any domain.
const mediaHostPattern = `${mediaConfig.subdomain.toLowerCase()}\\..+`;
const onMediaHost = [{ type: "host" as const, value: mediaHostPattern }];

// No page or file exists at this path, so it returns the standard Next.js 404.
const NOT_FOUND = "/not-found";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      // Must be beforeFiles: otherwise pages and public files match first.
      // Every matching rule applies in order, so keep the /media rule first.
      beforeFiles: [
        // /media is internal: visitors get a 404 for it on every host.
        { source: "/media", destination: NOT_FOUND },
        // The media subdomain shows the media page at "/".
        { source: "/", has: onMediaHost, destination: "/media" },
        // Standalone pages in /public belong to the links site only.
        { source: "/:file(.*\\.html)", has: onMediaHost, destination: NOT_FOUND },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
