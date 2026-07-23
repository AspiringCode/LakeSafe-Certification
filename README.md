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

## Production deployment

Launch domain is `certify.lakesafeinitiative.org`. DNS for that subdomain is
controlled by the LakeSafe organization, not this project, so deployment
proceeds on the Vercel-provided URL first; the custom domain is added once the
CNAME record resolves (see the DNS request doc once it's committed). Set
`NEXT_PUBLIC_BASE_URL` to the final custom domain from the start so no
production certificate is ever issued with a verification URL that later stops
resolving.

1. **Done.** A dedicated Neon production branch named `production` exists,
   isolated from the `dev` branch (the original default branch was renamed
   `dev` -- it had been used as the working database, not a real production
   branch, despite its old name). Schema and content are seeded: 2 levels, 123
   questions, 0 feedback/user rows.
2. In Vercel, create a standard Next.js project from this repository root.
3. Set Production environment variables:

```bash
DATABASE_URL=postgres://...pooled-production-branch...?sslmode=require
AUTH_SECRET=replace-with-a-new-production-only-secret
NEXT_PUBLIC_BASE_URL=https://certify.lakesafeinitiative.org
```

To enable Google OAuth, create a Google OAuth 2.0 Web application and add this production authorized redirect URI:

```text
https://certify.lakesafeinitiative.org/api/auth/callback/google
```

When Google sign-in is also intended on the Vercel deployment host or preview deployments, add that deployment's callback URI as an additional authorized redirect URI:

```text
https://your-vercel-project.vercel.app/api/auth/callback/google
```

Then set both `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET` in the same Vercel environment. Google users must have a Google-verified email address; their educator account is created automatically on first sign-in. Keep both variables unset to hide Google sign-in.

4. **Done.** Schema and content applied to the `production` branch.
   Note for anyone repeating this on a fresh project: the `production` branch
   was created with `neonctl branches create --schema-only`, which copies table
   structure from the parent branch with zero rows -- faster than migrating an
   empty database from scratch, but it also copies zero rows into Drizzle's own
   `drizzle.__drizzle_migrations` bookkeeping table. Reconcile that table
   (insert the same `id`/`hash`/`created_at` rows present on `dev`) before
   running `db:migrate` on the new branch, or the migrator will try to
   `CREATE TABLE` objects that already exist and fail. After reconciling,
   `npm.cmd run db:migrate` correctly no-ops, and `npm.cmd run db:seed` imports
   content normally.

5. **Done.** Confirmed production counts and migration state:

- 2 levels exist.
- 123 questions exist.
- `feedback` table exists, 0 rows.
- `users` table exists, 0 rows (production starts with no accounts).

6. Deploy with Vercel's default Next.js build command.

7. Smoke-test the live URL:

- Register an educator.
- Create a roster using labels only.
- Start a session and copy an access code.
- Complete an exam, including the ordering question with keyboard controls.
- Refresh mid-exam and confirm the attempt resumes.
- Submit and confirm results render.
- On pass, download the certificate PDF.
- Verify the certificate record by ID on `/verify`.
- Submit beta feedback from the dashboard or result page.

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
