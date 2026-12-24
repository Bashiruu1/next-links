# AGENTS.md — AI coding assistant guide

> This file is for AI assistants (Claude, Copilot, Cursor, etc.) working in this repo.
> Read it fully before writing any code or running any commands.

---

## ⚠️ This is NOT a standard Next.js project

This project uses **Next.js 16.2.6** — a version with breaking changes relative to the Next.js 13–15 range in most training data. Before writing any Next.js-specific code, read the relevant guide in:

```
node_modules/next/dist/docs/
```

Pay attention to deprecation notices. APIs you expect may not exist, or may behave differently.

Key differences to be aware of:
- App Router only — no `pages/` directory
- Deployed on Vercel. `next.config.ts` only defines the media subdomain rewrite; there is no `output: 'export'`
- React 19 — some patterns from older React versions are deprecated
- Tailwind CSS v4 — uses `@import "tailwindcss"` in CSS, not `@tailwind base/components/utilities`

---

## Architecture overview

```
src/
├── app/page.tsx          ← links page; async Server Component; all server-side data fetching happens here
├── app/media/page.tsx    ← media page (placeholder)
├── config/
│   ├── links/index.ts    ← links page data (links, meta)
│   ├── media/index.ts    ← media page data (subdomain, meta)
│   └── shared/index.ts   ← data used by every page (profile, socials, theme)
├── components/
│   ├── links/            ← links page items
│   └── shared/           ← TopBar, ProfileHeader, share UI, icons, useShare
└── lib/platforms/        ← TikTok and Instagram clients, services and registry

tests/                    ← Vitest + RTL tests, mirrors src/ structure
public/                   ← static assets (avatar, etc.)
```

There is no API layer, no database, no auth. Card data (follower counts, thumbnails) is fetched on the **server** inside `app/page.tsx`. The page is prerendered at build time and revalidated once a day (`export const revalidate = 86400`).

---

## The config is the product

`src/config/` is the only place end-users should need to edit. It is the entire customization surface. When adding features, prefer extending the config types over hard-coding values in components.

- `@/config/shared` exports `sharedConfig` (profile, socials, theme) and the `SharedConfig` and `SocialPlatform` types.
- `@/config/links` exports `config`, which is `sharedConfig` plus `links` and `meta`, and the link types.

- `@/config/media` exports `mediaConfig` (subdomain and page metadata).

Code under `shared/` and `media/` must not import from `@/config/links` or `@/components/links` (checked by `tests/boundaries.test.ts`).

## Media subdomain routing

`next.config.ts` rewrites `/` to `/media` when the hostname starts with `mediaConfig.subdomain` followed by a dot, on any domain. It must stay a `beforeFiles` rewrite, or the home page matches first. `next.config.ts` imports `./src/config/media` by relative path, so that file must not use `@/` imports.

The three link types are:
- `ButtonLink` — a simple pill button
- `CardLink` — a card with stacked phone thumbnails (`platform` + `handle` for live data; `videos?: string[]` is deprecated)
- `SocialPillLink` — a pill with optional avatar and platform icon

Do not create parallel type definitions.

---

## How thumbnails work

`src/app/page.tsx` resolves each card link:

- `platform` + `handle` → the service from `platformRegistry` (`src/lib/platforms/registry.ts`). Services return empty data when credentials are missing or a request fails.
- Deprecated `videos` → `fetchThumbnailsFromUrls(urls: string[]): Promise<string[]>` in `src/lib/platforms/tiktok/TikTokService.ts`.

`fetchThumbnailsFromUrls`:

- Calls `https://www.tiktok.com/oembed?url=<encoded>` for each TikTok URL
- Non-TikTok URLs are fast-rejected without a network call
- Returns `""` (empty string) for a URL that fails — never throws
- Called only from `app/page.tsx`; never from client components

Credentials come from `TIKTOK_CLIENT_KEY`, `TIKTOK_CLIENT_SECRET`, `TIKTOK_REFRESH_TOKEN` and `INSTAGRAM_ACCESS_TOKEN`.

When writing tests for this function, mock `fetch` with `vi.stubGlobal` and store the spy **before** calling `stubGlobal` (it returns `globalThis`, not the spy):

```ts
// CORRECT
const spy = vi.fn().mockResolvedValue(...);
vi.stubGlobal("fetch", spy);

// WRONG — spy will be globalThis, not a vi.fn()
const spy = vi.stubGlobal("fetch", vi.fn().mockResolvedValue(...));
```

---

## Component conventions

- **Client components** (`"use client"`) only when browser APIs are needed (event handlers, `navigator.share`, `window`, etc.)
- **Server components** by default — `app/page.tsx` is async and fetches on the server
- **No `next/image`** for externally-fetched URLs (TikTok thumbnails) — use plain `<img>` tags. The Vitest config mocks `next/image` anyway.
- **Theming** — pass theme values as inline `style` props (e.g., `style={{ color: theme.textColor }}`). Tailwind classes are for layout/spacing only.
- **Three-dot indicator** on interactive link items uses an SVG with 3 circles, not a text character or chevron.

---

## TypeScript rules

- `strict: true` — no implicit `any`, no non-null assertions without justification
- Path alias `@/*` resolves to `src/*` — always use `@/` imports, never relative `../../`
- `tests/` and `vitest.config.mts` are excluded from the main `tsconfig.json`; they use `tsconfig.test.json`

---

## Testing

Tests live in `tests/`, mirroring `src/`:

```
tests/
├── components/    ← React Testing Library component tests (links/, shared/)
├── config/        ← config shape/completeness validation
├── lib/           ← TikTok unit tests (fetch mocking)
├── app-page.test.tsx ← page-level tests
├── __mocks__/     ← next/image stub (renders plain <img>)
└── setup.ts       ← imports @testing-library/jest-dom
```

Runner: `npm run test:run` (CI) or `npm run test` (watch).

Vitest is configured in `vitest.config.mts`:
- Environment: jsdom
- Globals: enabled (no need to import `describe`/`it`/`expect`)
- `@/*` alias: explicit `resolve.alias` in vitest config (`vite-tsconfig-paths` alone doesn't cover the `exclude`d dirs)
- `next/image` is aliased to `tests/__mocks__/next-image.tsx`

**Always run `npm run test:run` after any change.** CI will fail on any failing test.

---

## Commands

```bash
npm run dev            # dev server (requires correct SWC binary for your platform)
npm run build          # production build  (fetches card data)
npm run start          # serve the production build
npm run test:run       # run all tests once (safe on any platform — no SWC needed)
npm run test           # watch mode
npm run lint           # ESLint
npm run test:coverage  # coverage report
```

### SWC platform note

`npm run dev` and `npm run build` require the SWC binary for your OS/arch. The installed binary is `@next/swc-darwin-arm64` (Apple Silicon). On Linux (including CI), `@next/swc-linux-arm64-gnu` is downloaded automatically when `npm ci` runs in GitHub Actions. Do not try to run `next dev` or `next build` in an environment without the correct binary.

Vitest (`npm run test:run`) does **not** use SWC and works on any platform.

---

## CI / deployment

`.github/workflows/ci.yml`:
- Triggers: push and pull request to `main`
- Steps: `npm ci` → `npm run lint` → `npm run test:run`

CI does not build or deploy. Vercel builds and deploys the site.

---

## Docker

Services in `docker-compose.yml`:

| Service | Purpose | Port |
|---|---|---|
| `dev` | Next.js dev server with source mount | 3000 |
| `test` | Runs `npm run test:run` and exits | — |

```bash
docker-compose up dev
docker-compose run --rm test
```

---

## What NOT to do

- Do not add a `pages/` directory — App Router only
- Do not use `getStaticProps` / `getServerSideProps` — these are Pages Router APIs
- Do not fetch data in client components — all fetching happens on the server in `app/page.tsx`
- Do not hard-code colors or profile data in components — extend the config in `src/config/` instead
- Do not use `next/image` with external TikTok thumbnail URLs — use plain `<img>`
- Do not delete `next.config.ts` — it is the real config file for this project
- Do not add `next.config.js` — it takes precedence over `next.config.ts`, which is then ignored. It is gitignored; if a local copy exists, your builds differ from Vercel's
