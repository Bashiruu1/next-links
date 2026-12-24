// ─────────────────────────────────────────────────────────────────────────────
// next-links · config/media
//
// Settings for the media page (/media).
//
// next.config.ts imports this file, so keep it free of `@/` imports.
// ─────────────────────────────────────────────────────────────────────────────

export interface MediaConfig {
  /**
   * Subdomain that shows the media page at "/", on any domain. "media" matches
   * media.your-domain.com. The label only: no dots, protocol or domain.
   */
  subdomain: string;
  meta: {
    /** Browser tab / SEO title */
    title: string;
    /** SEO meta description */
    description: string;
  };
}

export const mediaConfig: MediaConfig = {
  subdomain: "media",
  meta: {
    title: "Sarah Bashir | Media",
    description: "Media page for Sarah Bashir.",
  },
};
