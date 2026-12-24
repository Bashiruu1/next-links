import { describe, it, expect } from "vitest";
import { mediaConfig } from "@/config/media";

describe("mediaConfig", () => {
  it("has a single subdomain label", () => {
    expect(mediaConfig.subdomain).toMatch(/^[a-z0-9-]+$/i);
  });

  it("has a non-empty title and description", () => {
    expect(mediaConfig.meta.title.trim()).not.toBe("");
    expect(mediaConfig.meta.description.trim()).not.toBe("");
  });
});
