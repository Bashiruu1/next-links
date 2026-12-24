# syntax=docker/dockerfile:1
# ─────────────────────────────────────────────────────────────────────────────
# next-links · Dockerfile
#
# Multi-stage build for local development:
#   base     shared Node 20 layer with dependencies installed
#   dev      `npm run dev` hot-reload server  (docker-compose up dev)
#   test     `npm run test:run` — runs Vitest once and exits
# ─────────────────────────────────────────────────────────────────────────────

# ── base: node + deps ─────────────────────────────────────────────────────────
FROM node:20-alpine AS base
WORKDIR /app

# Copy manifests first so Docker can cache the npm ci layer independently.
COPY package*.json ./
RUN npm ci

# ── dev: hot-reload development server ───────────────────────────────────────
FROM base AS dev
COPY . .
EXPOSE 3000
ENV NODE_ENV=development
CMD ["npm", "run", "dev"]

# ── test: run Vitest once and exit ────────────────────────────────────────────
FROM base AS test
COPY . .
ENV NODE_ENV=test
# Run tests non-interactively (CI mode).
CMD ["npm", "run", "test:run"]
