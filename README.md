# SEOGIANT Starter (Next.js + Tailwind + Prisma)

A minimal foundation for SEOGIANT. Pairs with the architecture & roadmap in the canvas.

## Quickstart

```bash
pnpm i # or npm/yarn
cp .env.example .env.local
# create a Postgres DB and paste DATABASE_URL in .env.local
pnpm dev
```

## Scripts
- `dev` — run next dev
- `build` — next build
- `start` — next start
- `lint` — next lint

## Deploy to Vercel
1) Push to GitHub
2) Import the repo to Vercel
3) Set env vars (same as .env.local)
4) Deploy

## Notes
- Prisma schema is included but not required to run dev server.
- Auth/Billing/Jobs are stubs to be added per the roadmap.
