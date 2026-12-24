import { describe, it, expect, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import Home, { metadata } from "@/app/page";
import { config } from "@/config/links";

const original = { links: config.links, show: config.meta.showProjectBranding };

afterEach(() => {
  config.links = original.links;
  config.meta.showProjectBranding = original.show;
});

async function renderPage(showProjectBranding: boolean) {
  config.links = []; // no links, so no build-time network calls
  config.meta.showProjectBranding = showProjectBranding;
  render(await Home());
}

function repoLinks() {
  return screen
    .queryAllByRole("link")
    .filter((link) => link.getAttribute("href") === config.meta.repoUrl);
}

describe("Home metadata", () => {
  it("uses the links title and description", () => {
    expect(metadata.title).toBe(config.meta.title);
    expect(metadata.description).toBe(config.meta.description);
  });
});

describe("Home theme", () => {
  it("passes the page background and grid colors to the stylesheet", async () => {
    await renderPage(false);
    const main = screen.getByRole("main");
    expect(main.style.getPropertyValue("--page-bg")).toBe(config.theme.background);
    expect(main.style.getPropertyValue("--page-grid")).toBe(config.theme.gridColor);
  });
});

describe("Home project branding", () => {
  it("hides every repo link and the credit when false", async () => {
    await renderPage(false);
    expect(repoLinks()).toHaveLength(0);
    expect(screen.queryByText("next-links")).not.toBeInTheDocument();
  });

  it("shows both repo links and the credit when true", async () => {
    await renderPage(true);
    expect(repoLinks()).toHaveLength(2);
    expect(screen.getByText("next-links")).toBeInTheDocument();
  });
});
