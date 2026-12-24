# next-links

A self-hostable Linktree clone built with Next.js. Customize a single config file and deploy to Vercel — no database, and no API keys required.

Live demo: *(add your URL here)*

---

## Features

- **Single config file** — profile, socials and colors live in `src/config/shared/`; links and metadata in `src/config/links/`
- **Three link types** — pill buttons, social pills with avatars, and TikTok-style cards with stacked phone thumbnails
- **Server-side platform data** — optional TikTok / Instagram credentials add live follower counts and thumbnails; static fallbacks otherwise
- **Daily refresh** — the page revalidates once a day (`revalidate = 86400`)
- **Media page** — served at `/` on its own subdomain
- **Share modal** — native share sheet on mobile, clipboard + social links fallback on desktop
- **Dark grid theme** — configurable via the theme block in `src/config/shared/index.ts`
- **Typed config** — full TypeScript types with JSDoc; wrong config is a compile error
- **Tests** — Vitest + React Testing Library covering components, the page, and config
- **Docker support** — dev and test services via docker-compose (see [Docker](#docker))

---

## Quick start

```bash
git clone https://github.com/Bashiruu1/next-links
cd next-links
npm install
npm run dev                # http://localhost:3000
```

---

## Customizing your page

Edit two files. Profile, theme and socials are in **`src/config/shared/index.ts`**:

```ts
export const sharedConfig: SharedConfig = {
  profile: {
    name: "Your Name",
    bio:  "Your bio here",
    avatar: "/avatar.png",   // drop your photo in public/
    username: "your.handle",
  },

  theme: {
    background:  "#3A2218",  // page background
    gridColor:   "rgba(200, 160, 120, 0.10)",
    buttonBg:    "#7D6452",
    buttonText:  "#FFFFFF",
    textColor:   "#FFFFFF",
    subtextColor:"#C8B09A",
  },

  socials: [
    { platform: "instagram", url: "https://instagram.com/yourhandle" },
    { platform: "tiktok",    url: "https://tiktok.com/@yourhandle" },
    // instagram | tiktok | twitter | youtube | facebook | linkedin | github | website
  ],
};
```

Links and page metadata are in **`src/config/links/index.ts`**:

```ts
export const config: SiteConfig = {
  ...sharedConfig,

  links: [
    // Pill button
    {
      type: "button",
      label: "My Website",
      url: "https://example.com",
      share: { title: "My Website", description: "Shown in the share preview" },
    },

    // Platform card: live data when credentials are set, static fallback otherwise
    {
      type: "card",
      platform: "tiktok",
      handle: "@yourhandle",
      label: "TikTok",
      followerCount: 1000,  // fallback, optional
    },

    // Social pill with avatar
    {
      type: "social",
      platform: "youtube",
      label: "YouTube",
      avatar: "/yt-avatar.png",  // optional
      url: "https://youtube.com/@yourhandle",
    },
  ],

  meta: {
    title: "Your Name | Links",
    description: "Your bio",
    url: "https://your-domain.com",
    repoUrl: "https://github.com/you/next-links",
    showProjectBranding: true,  // false hides the repo links and footer credit
  },
};
```

After editing, run `npm run build` to check the result.

---

## npm scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server at `http://localhost:3000` |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run test` | Vitest in watch mode |
| `npm run test:run` | Vitest single run (used in CI) |
| `npm run test:ui` | Vitest browser UI |
| `npm run test:coverage` | Coverage report |
| `npm run lint` | ESLint |
| `npm run preflight` | Lint + type-check (run before pushing) |

---

## Project structure

```
next-links/
├── src/
│   ├── app/
│   │   ├── page.tsx          # async Server Component — resolves card data on the server
│   │   ├── media/page.tsx    # media page (placeholder)
│   │   ├── layout.tsx        # root layout, CSP
│   │   └── globals.css       # dark grid background + Tailwind
│   ├── components/
│   │   ├── links/            # links page items: button, card, social pill
│   │   └── shared/           # TopBar, ProfileHeader, share UI, icons
│   ├── config/
│   │   ├── links/index.ts    # ← your links and page metadata
│   │   ├── media/index.ts    # ← media page subdomain and metadata
│   │   └── shared/index.ts   # ← your profile, socials and theme
│   └── lib/
│       └── platforms/        # TikTok and Instagram clients, services, registry
├── tests/                    # Vitest + React Testing Library
├── scripts/
│   └── get-tiktok-token.mts  # one-time TikTok refresh token setup
├── public/                   # static assets
├── .github/workflows/
│   └── ci.yml                # lint + tests on pushes and PRs to main
├── Dockerfile
├── docker-compose.yml
├── next.config.ts
├── vitest.config.mts
└── tsconfig.json             # strict TypeScript, @/* → src/*
```

---

## Deploying to Vercel

Import the repository in Vercel, or run:

```bash
npx vercel
```

Vercel detects Next.js automatically. Deploys are handled by Vercel; the GitHub Actions workflow only runs lint and tests.

To show live TikTok or Instagram data, set these environment variables in your Vercel project:

| Variable | Used for |
|---|---|
| `TIKTOK_CLIENT_KEY`, `TIKTOK_CLIENT_SECRET`, `TIKTOK_REFRESH_TOKEN` | TikTok follower count and video covers (see `scripts/get-tiktok-token.mts`) |
| `INSTAGRAM_ACCESS_TOKEN` | Instagram follower count and media thumbnails |

The data belongs to the account that owns the token.

---

## Media subdomain

A rewrite in `next.config.ts` shows the media page at `/` on the subdomain set in `src/config/media/index.ts`, whatever the domain:

```ts
export const mediaConfig: MediaConfig = {
  subdomain: "media",  // media.your-domain.com
  meta: { title: "Your Name | Media", description: "Your media page" },
};
```

Add `media.your-domain.com` to the same Vercel project.

| Visit | Result |
|---|---|
| `your-domain.com` | links page |
| `media.your-domain.com` | media page |
| `/media` on either | 404 |
| any other unknown path | 404 |

The page source is in `src/app/media/`, but `/media` itself is never served. HTML files in `public/` load on the main domain only. Hosts without the subdomain, including `localhost` and `*.vercel.app` preview URLs, show the links page.

To try it locally:

```bash
npm run build && npm run start
# then open http://media.localhost:3000
```

---

## Docker

```bash
# Dev server
docker-compose up dev

# Run tests
docker-compose run --rm test
```

---

## How card data works

`src/app/page.tsx` resolves each `card` link on the server:

- With `platform` and `handle`, the matching service in `src/lib/platforms/` fetches follower count and thumbnails. Without credentials, the card falls back to the static config values.
- With the deprecated `videos` field, thumbnails come from TikTok's public oEmbed endpoint, no API key needed.

The page is prerendered at build time and regenerated at most once a day, so the browser never calls these APIs.

---

## Tech stack

| | |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19, Tailwind CSS v4 |
| Language | TypeScript 5 (strict) |
| Tests | Vitest 4 + React Testing Library 16 + jsdom |
| CI | GitHub Actions (lint + tests) |
| Hosting | Vercel |
| Local containers | Docker (dev + test) |

---

## License

MIT
