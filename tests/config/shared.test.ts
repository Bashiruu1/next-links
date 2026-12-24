import { describe, it, expect } from "vitest";
import { sharedConfig } from "@/config/shared";

// ── profile ───────────────────────────────────────────────────────────────────

describe("sharedConfig.profile", () => {
  it("has a non-empty name", () => {
    expect(sharedConfig.profile.name.trim()).not.toBe("");
  });

  it("has a non-empty bio", () => {
    expect(sharedConfig.profile.bio.trim()).not.toBe("");
  });

  it("has a non-empty avatar", () => {
    expect(sharedConfig.profile.avatar.trim()).not.toBe("");
  });

  it("has a non-empty username", () => {
    expect(sharedConfig.profile.username.trim()).not.toBe("");
  });
});

// ── socials ───────────────────────────────────────────────────────────────────

describe("sharedConfig.socials", () => {
  it("is an array", () => {
    expect(Array.isArray(sharedConfig.socials)).toBe(true);
  });

  it("every entry has a platform and a url", () => {
    sharedConfig.socials.forEach((s) => {
      expect(s.platform).toBeTruthy();
      expect(s.url).toMatch(/^https?:\/\//);
    });
  });
});

// ── theme ─────────────────────────────────────────────────────────────────────

describe("sharedConfig.theme", () => {
  const REQUIRED_KEYS: Array<keyof typeof sharedConfig.theme> = [
    "background",
    "gridColor",
    "buttonBg",
    "buttonText",
    "textColor",
    "subtextColor",
  ];

  it.each(REQUIRED_KEYS)('theme.%s is a non-empty string', (key: typeof REQUIRED_KEYS[number]) => {
    expect(typeof sharedConfig.theme[key]).toBe("string");
    expect(sharedConfig.theme[key].trim()).not.toBe("");
  });
});
