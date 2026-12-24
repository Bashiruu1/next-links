// @vitest-environment node
import { describe, it, expect } from "vitest";
import {
  getRewrittenUrl,
  unstable_getResponseFromNextConfig,
} from "next/experimental/testing/server";
// Explicit extension: an untracked next.config.js would otherwise be picked up.
import nextConfig from "../next.config.ts";
import { mediaConfig } from "@/config/media";

/** The path Next rewrites a request to, or null when no rewrite applies. */
async function rewrittenPath(url: string) {
  const response = await unstable_getResponseFromNextConfig({
    url,
    nextConfig,
    headers: { host: new URL(url).host },
  });
  const rewritten = getRewrittenUrl(response);
  return rewritten ? new URL(rewritten).pathname : null;
}

const { subdomain } = mediaConfig;
const mediaHost = `${subdomain}.sarahbashir.com`;
const roadmap = "/learning_about_cyber_security.html";

describe("media subdomain routing", () => {
  it("uses beforeFiles, so pages and public files cannot win", async () => {
    const rewrites = await nextConfig.rewrites!();
    expect(rewrites).toMatchObject({ afterFiles: [], fallback: [] });
  });

  it.each([mediaHost, `${subdomain}.example.org`, `${subdomain}.localhost:3000`])(
    'shows the media page at "/" on %s',
    async (host) => {
      expect(await rewrittenPath(`https://${host}/`)).toBe("/media");
    }
  );

  it.each([
    "sarahbashir.com",
    "www.sarahbashir.com",
    `${subdomain}xsarahbashir.com`,
    `my${subdomain}.sarahbashir.com`,
    `www.${subdomain}.sarahbashir.com`,
  ])('leaves "/" alone on %s', async (host) => {
    expect(await rewrittenPath(`https://${host}/`)).toBeNull();
  });

  it.each(["sarahbashir.com", mediaHost, "localhost:3000"])(
    "returns not found for /media on %s",
    async (host) => {
      expect(await rewrittenPath(`https://${host}/media`)).toBe("/not-found");
    }
  );

  it("keeps the links site's HTML pages off the media host", async () => {
    expect(await rewrittenPath(`https://${mediaHost}${roadmap}`)).toBe("/not-found");
    expect(await rewrittenPath(`https://sarahbashir.com${roadmap}`)).toBeNull();
  });

  it("still serves the favicon on the media host", async () => {
    expect(await rewrittenPath(`https://${mediaHost}/favicon.ico`)).toBeNull();
  });
});
