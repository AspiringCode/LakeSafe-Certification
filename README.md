# LakeSafe Testing Platform

Phase-1 MVP for the LakeSafe water-safety literacy certification platform.

## Stack

- Next.js 15 App Router
- TypeScript + Tailwind CSS
- Postgres on Neon
- Drizzle ORM
- Auth.js v5 credentials auth
- Vitest
- pdf-lib certificate rendering

## Local Quickstart

1. Create a Neon Postgres database.
2. Copy `.env.example` to `.env.local`.
3. Set:

```bash
DATABASE_URL=postgres://user:pass@host/db?sslmode=require
AUTH_SECRET=replace-with-openssl-rand-base64-32
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

Optional Google OAuth:

```bash
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
```

Do not commit `.env.local`. Use a separate `AUTH_SECRET` for each environment.

4. Install dependencies:

```bash
npm install
```

5. Generate/apply schema and seed content:

```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

6. Run locally:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm test
npm run build
```

## Deployment

Deploy to Vercel as a standard Next.js app.

Set the same environment variables in Vercel:

- `DATABASE_URL`
- `AUTH_SECRET`
- `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET` if Google sign-in is used
- `NEXT_PUBLIC_BASE_URL`, for example `https://certify.lakesafeinitiative.org`

After the Neon database is available, run the migration and seed commands once against the production database:

```bash
npm run db:migrate
npm run db:seed
```

The default Vercel build command, `next build`, is sufficient.

## Content

Seed files live in `content/levels`. The import validates:

- pool size is at least `poolMultiplier * numQuestions`
- question topics are declared on the level
- `externalKey` values are unique per level
- signage `imagePath` files exist under `public/`

The committed Level 1 and Level 2 banks are development starter content. They need LakeSafe partner review before public launch.

## Troubleshooting

### `Cannot find module './vendor-chunks/@auth.js'`

A mixed `.next` build state from overlapping dev/build/start runs. Fix:

1. Stop all project Next.js processes.
2. Delete the `.next` directory.
3. Rebuild with `npm.cmd run build` or restart dev with `npm.cmd run dev`.
