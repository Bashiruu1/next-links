// ─────────────────────────────────────────────────────────────────────────────
// next-links · config/media
//
// Settings for the media page (/media).
//
// next.config.ts imports this file, so keep it free of `@/` imports.
// ─────────────────────────────────────────────────────────────────────────────

export interface MediaConfig {
  /**
   * Hostname that shows the media page at "/". Hostname only: no protocol,
   * port or path, e.g. "media.your-domain.com".
   */
  host: string;
  meta: {
    /** Browser tab / SEO title */
    title: string;
    /** SEO meta description */
    description: string;
  };
}

export const mediaConfig: MediaConfig = {
  host: "media.sarahbashir.com",
  meta: {
    title: "Sarah Bashir | Media",
    description: "Media page for Sarah Bashir.",
  },
};
