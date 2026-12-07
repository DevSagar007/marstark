# Huurbaken — project conventions

Marketing + lead-capture website for **Huurbaken**, a fictional company that buys
rented homes and buildings directly from their owners. Primary goal: an owner
leaves their details so Huurbaken can contact them.

## Layout

```
client/   Next.js (App Router, TypeScript, Tailwind v4) — bilingual site (nl, en)
server/   Express API (CommonJS) — modular: one folder per domain module
```

## Client rules

- Every page lives under `app/[locale]/`. Supported locales: `nl` (default), `en`.
  `proxy.ts` redirects `/` to the visitor's best locale.
- All copy comes from `dictionaries/{nl,en}.ts`. Never hard-code user-facing
  text in components. Both dictionaries share the `Dictionary` type, so a
  missing key is a type error.
- Brand tokens live in `app/globals.css` (`@theme`). Use the tokens
  (`bg-ink`, `text-brass`, …), not raw hex values.
- Components: `components/ui` (primitives), `components/layout` (header,
  footer, switcher), `components/sections` (page sections), `components/forms`.
- The lead form posts to a server action, which calls the API. The browser
  never talks to the API directly (no CORS, no exposed API URL).

## Server rules

- `src/modules/<name>/` holds `*.routes.js`, `*.controller.js`,
  `*.service.js`, `*.repository.js`, `*.schema.js`. Controllers stay thin;
  business rules sit in services; storage sits in repositories.
- Validation uses zod schemas; errors go through `HttpError` and the shared
  error handler, which returns `{ error: { code, message, details? } }`.
- Storage is an in-memory repository seeded from `src/data/*.json` (test data
  only). Swapping in a database means writing a new repository with the same
  methods.
- Tests: `node --test` in `server/test`.

## Style

- Design must read as a real Dutch property company: calm, editorial, plenty
  of whitespace, real photography, concrete numbers. No gradient blobs, no
  emoji, no generic "AI startup" copy.
- Write plain, specific copy. Dutch copy uses "u" (formal).
