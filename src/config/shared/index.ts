// ─────────────────────────────────────────────────────────────────────────────
// next-links · config/shared
//
// Settings used by every page.
//
// 1. Update `profile`   → your name, bio, avatar path, and username
// 2. Update `socials`   → which social-icon shortcuts appear under your bio
// 3. Update `theme`     → tweak colours to match your brand
// ─────────────────────────────────────────────────────────────────────────────

// ── Types ────────────────────────────────────────────────────────────────────

export type SocialPlatform =
  | "instagram"
  | "tiktok"
  | "twitter"
  | "youtube"
  | "facebook"
  | "linkedin"
  | "github"
  | "website";

export interface SharedConfig {
  profile: {
    /** Displayed name */
    name: string;
    /** One-line bio shown under the name */
    bio: string;
    /**
     * Path to your avatar image in /public, e.g. "/avatar.jpg"
     * Recommended size: 200×200 px, square or circular crop
     */
    avatar: string;
    /** Used in the page footer ("Join @username on …") */
    username: string;
  };
  /**
   * Small social-platform icons shown as a row under the bio.
   * Supported values: "instagram" | "tiktok" | "twitter" | "youtube" |
   *                   "facebook" | "linkedin" | "github" | "website"
   */
  socials: Array<{ platform: SocialPlatform; url: string }>;
  theme: {
    /** Page background colour */
    background: string;
    /** Thin grid-line colour (CSS colour string) */
    gridColor: string;
    /** Default button / card background */
    buttonBg: string;
    /** Button text colour */
    buttonText: string;
    /** Primary text colour (name, labels) */
    textColor: string;
    /** Secondary text colour (bio, subtitles) */
    subtextColor: string;
  };
}

// ── Config ────────────────────────────────────────────────────────────────────

export const sharedConfig: SharedConfig = {
  // ── Profile ──────────────────────────────────────────────────────────────
  profile: {
    name: "Sarah Bashir",
    bio: "Creating our dream life, one brick at a time! 🏠✨",
    // Drop your photo into /public/avatar.jpg and update this path.
    avatar: "https://ugc.production.linktr.ee/21394185-b95b-4177-aa0e-1a615db2aa74_IMG-0904.jpeg?io=true&size=avatar-v3_0",
    username: "sarah.bashir",
  },

  // ── Social icon row ───────────────────────────────────────────────────────
  socials: [
    { platform: "instagram", url: "https://www.instagram.com/sarah.rh.bashir" },
    { platform: "tiktok", url: "https://www.tiktok.com/@sarah.rh.bashir" },
  ],

  // ── Theme ─────────────────────────────────────────────────────────────────
  theme: {
    background: "#3A2218",
    gridColor: "rgba(200, 160, 120, 0.10)",
    buttonBg: "#7D6452",
    buttonText: "#FFFFFF",
    textColor: "#FFFFFF",
    subtextColor: "#C8B09A",
  },
};
