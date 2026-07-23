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

Deploy to the default Vercel URL for this beta. Do not configure a custom domain in this phase.

1. Create a dedicated Neon production branch. Do not reuse the dev branch connection string.
2. In Vercel, create a standard Next.js project from this repository root.
3. Set Production environment variables:

```bash
DATABASE_URL=postgres://...pooled-production-branch...?sslmode=require
AUTH_SECRET=replace-with-a-new-production-only-secret
NEXT_PUBLIC_BASE_URL=https://your-vercel-project.vercel.app
```

To enable Google OAuth, create a Google OAuth 2.0 Web application and add this authorized redirect URI:

```text
https://your-vercel-project.vercel.app/api/auth/callback/google
```

Then set both `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET` in the same Vercel environment. Google users must have a Google-verified email address; their educator account is created automatically on first sign-in. Keep both variables unset to hide Google sign-in.

4. Apply schema and seed the production branch:

```bash
npm.cmd run db:migrate
npm.cmd run db:seed
```

5. Confirm production counts and migration state:

- 2 levels exist.
- 123 questions exist.
- `feedback` table exists.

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
