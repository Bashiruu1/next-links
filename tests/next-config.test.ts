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

describe("media host rewrite", () => {
  it("is a beforeFiles rewrite, so the home page cannot win", async () => {
    const rewrites = await nextConfig.rewrites!();
    expect(rewrites).toMatchObject({
      beforeFiles: [{ source: "/", destination: "/media" }],
    });
  });

  it.each([mediaConfig.host, `${mediaConfig.host}:3000`])(
    'serves /media at "/" on %s',
    async (host) => {
      expect(await rewrittenPath(`https://${host}/`)).toBe("/media");
    }
  );

  it.each([
    "sarahbashir.com",
    "www.sarahbashir.com",
    "mediaxsarahbashir.com",
    `${mediaConfig.host}.example.com`,
  ])('leaves "/" alone on %s', async (host) => {
    expect(await rewrittenPath(`https://${host}/`)).toBeNull();
  });

  it("leaves other paths alone on the media host", async () => {
    expect(await rewrittenPath(`https://${mediaConfig.host}/favicon.ico`)).toBeNull();
  });
});
