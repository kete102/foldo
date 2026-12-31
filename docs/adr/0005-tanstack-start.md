# ADR-0005: Use TanStack Start for the web application

## Status

Accepted

## Context

Foldo needs server-rendered public content, interactive browser-based document workflows, and a production Node deployment on Railway. The existing Next.js migration was incomplete and left framework-specific configuration and dependencies in the monorepo.

## Decision

Use TanStack Start with TanStack Router as the only web framework. Use Vite for development and builds, and Nitro to produce the Node server deployed to Railway.

## Consequences

- Public routes can be server-rendered while browser-only document workflows remain interactive.
- File-based routes live under `apps/web/src/routes`.
- Production builds run from `.output/server/index.mjs`.
- Framework-specific tooling and dependencies must not leak into shared packages.
- Railway deployment remains pending until a production build and live service are verified.

## Alternatives considered

- Continue with Next.js: rejected because the project is migrating to TanStack Start.
- Client-only Vite application: rejected because public pages need server-rendered HTML for SEO and initial content access.
