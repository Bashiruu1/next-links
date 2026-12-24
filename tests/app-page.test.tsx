import { describe, it, expect, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";
import { config } from "@/config/links";

const original = { links: config.links, show: config.meta.showProjectBranding };

afterEach(() => {
  config.links = original.links;
  config.meta.showProjectBranding = original.show;
});

async function renderPage(showProjectBranding?: boolean) {
  config.links = []; // no links, so no build-time network calls
  config.meta.showProjectBranding = showProjectBranding;
  render(await Home());
}

function repoLinks() {
  return screen
    .queryAllByRole("link")
    .filter((link) => link.getAttribute("href") === config.meta.repoUrl);
}

describe("Home project branding", () => {
  it("hides every repo link and the credit when false", async () => {
    await renderPage(false);
    expect(repoLinks()).toHaveLength(0);
    expect(screen.queryByText("next-links")).not.toBeInTheDocument();
  });

  it.each([true, undefined])("shows both repo links when %s", async (value) => {
    await renderPage(value);
    expect(repoLinks()).toHaveLength(2);
    expect(screen.getByText("next-links")).toBeInTheDocument();
  });
});
