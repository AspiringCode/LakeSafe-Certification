# LakeSafe Testing Platform

[Open LakeSafe Certification](https://lakesafe-certification.vercel.app/)

## AI disclosure

I used AI to create the visuals for the LakeSafe testing website.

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
CNAME record resolves (see `docs/dns-request.md`). Set
`NEXT_PUBLIC_BASE_URL` to the final custom domain from the start so no
production certificate is ever issued with a verification URL that later stops
resolving.

### Runbook (repeat these steps on a fresh environment)

1. Create a dedicated Neon production branch, isolated from the `dev`
   branch. **If branching from an existing database with `neonctl branches
   create --schema-only`**, note that schema-only branches copy table
   structure with zero rows -- including zero rows in Drizzle's own
   `drizzle.__drizzle_migrations` bookkeeping table. Reconcile that table
   (insert the same `id`/`hash`/`created_at` rows present on the source
   branch) before running `db:migrate` on the new branch, or the migrator
   will try to `CREATE TABLE` objects that already exist and fail. After
   reconciling, `npm.cmd run db:migrate` correctly no-ops, and
   `npm.cmd run db:seed` imports content normally.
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

4. Apply schema and seed content to the production branch (`npm.cmd run db:migrate` then `npm.cmd run db:seed`).
5. Confirm production counts and migration state match the seed content (currently: 2 levels, 123 questions).
6. Deploy with Vercel's default Next.js build command.
7. Smoke-test the live URL:

- Register an educator.
- Create a roster using labels only.
- Start a session and copy an access code.
- Complete an exam, including the ordering question with keyboard controls, and confirm a signage question renders correctly if one is drawn.
- Refresh mid-exam and confirm the attempt resumes.
- Submit and confirm results render.
- On pass, download the certificate PDF.
- Verify the certificate record by ID on `/verify`.
- Let one attempt run past its time limit and confirm it auto-submits server-side.
- Submit beta feedback from the dashboard or result page.
- Delete any test data created during the smoke test from the production database afterward.

### Setup log -- 2026-07-23

The steps above were completed for this deployment:

- Neon: the project's only branch was misleadingly named `production` but had
  actually been used as the working/dev database. Renamed it to `dev`, then
  created a genuinely isolated `production` branch (schema-only from `dev`,
  migration tracking reconciled per the runbook note above). Verified: 2
  levels, 123 questions, 0 feedback/user rows.
- Vercel: project `aspiringcodes-projects/lakesafe-certification`, connected
  to GitHub. Production env set (`DATABASE_URL`, a fresh distinct
  `AUTH_SECRET`, `NEXT_PUBLIC_BASE_URL=https://certify.lakesafeinitiative.org`).
  Google OAuth vars deliberately unset. Deployed and live at
  `https://lakesafe-certification.vercel.app`.
- Custom domain `certify.lakesafeinitiative.org` added in Vercel; the DNS
  record request is drafted in `docs/dns-request.md` but **has not been sent
  yet**. Until the record resolves, the app is reachable only on the Vercel
  URL -- do not issue real production certificates before then, since
  `NEXT_PUBLIC_BASE_URL` already points at the not-yet-resolving domain.
- Live smoke test: see `docs/launch-smoke-test.md`. Result: **CONDITIONAL**
  -- the full flow passed, but live signage-question rendering and real-time
  timer auto-submit were not independently exercised (both are covered by the
  automated suite only). Launch approval is pending an explicit decision on
  whether that coverage is sufficient, or a follow-up live check.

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
