import type { Metadata } from "next";
import { mediaConfig } from "@/config/media";
import { sharedConfig } from "@/config/shared";

export const metadata: Metadata = {
  title: mediaConfig.meta.title,
  description: mediaConfig.meta.description,
};

/** Placeholder until the media page content is designed. */
export default function MediaPage() {
  const { profile, theme } = sharedConfig;

  return (
    <main
      className="flex min-h-screen w-full flex-col items-center justify-center gap-2 px-4 text-center"
      style={{ backgroundColor: theme.background }}
    >
      <h1 className="text-base font-semibold" style={{ color: theme.textColor }}>
        {profile.name}
      </h1>
      <p className="text-sm" style={{ color: theme.subtextColor }}>
        Media page coming soon.
      </p>
    </main>
  );
}
