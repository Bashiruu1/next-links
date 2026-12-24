import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import MediaPage, { metadata } from "@/app/media/page";
import { config } from "@/config/links";
import { mediaConfig } from "@/config/media";

describe("Media page", () => {
  it("renders the placeholder", () => {
    render(<MediaPage />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByText("Media page coming soon.")).toBeInTheDocument();
  });

  it("has its own title and description", () => {
    expect(metadata.title).toBe(mediaConfig.meta.title);
    expect(metadata.description).toBe(mediaConfig.meta.description);
    expect(metadata.title).not.toBe(config.meta.title);
    expect(metadata.description).not.toBe(config.meta.description);
  });
});
