// @vitest-environment node
import { describe, it, expect } from "vitest";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const root = path.resolve(__dirname, "..");

function sourceFiles(dir: string): string[] {
  const full = path.join(root, dir);
  if (!existsSync(full)) return [];
  return readdirSync(full, { recursive: true, encoding: "utf8" })
    .map((file) => path.join(full, file))
    .filter((file) => statSync(file).isFile() && /\.tsx?$/.test(file));
}

describe("import boundaries", () => {
  it.each([
    "src/app/media",
    "src/components/media",
    "src/components/shared",
    "src/config/media",
    "src/config/shared",
  ])("%s does not import from links", (dir) => {
    const offenders = sourceFiles(dir).filter((file) =>
      /(from|import)\s*\(?\s*["'][^"']*(config|components)\/links/.test(readFileSync(file, "utf8"))
    );
    expect(offenders).toEqual([]);
  });
});
