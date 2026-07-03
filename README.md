# Rowing Club Forum

A members-only forum for the club: people register, an admin approves or rejects
each account, and approved members get access to an anonymous discussion forum
with polls/voting, plus an admin-authored announcements page and a Lost & Found
board. Posts, comments and votes are anonymous to other members; the admin can
trace authorship for a specific item via the Moderation page (for handling
abuse), by ID. Lost & Found is the one exception to anonymity — posts there
show the reporter's name and email so items can actually be reunited with
their owner. Lost & Found photos are stored as bytes directly in Postgres
(no external file storage/API keys needed), capped at 5MB per image.

Stack: Next.js (App Router) + TypeScript + Tailwind, Prisma + PostgreSQL, custom
JWT-cookie auth (bcrypt + jose).

## Local development

The database runs locally via Prisma's built-in dev Postgres — no Docker needed.

```bash
npm install

# Start (or resume) the local dev database. Keep this running in the background;
# it persists across restarts under the same server name.
npx prisma dev -d

# Push the schema and generate the client (already done once, re-run after schema changes)
npx prisma db push
npx prisma generate

# Create the first admin account from the ADMIN_* values in .env
npx tsx prisma/seed.ts

npm run dev
```

Then visit http://localhost:3000. Register a normal account, then log in as the
seeded admin (`ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env`) at `/admin` to approve it.

### Environment variables (`.env`)

- `DATABASE_URL` — Postgres connection string.
- `SESSION_SECRET` — random secret used to sign session cookies. Generate one with
  `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`.
- `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` — used once by `prisma/seed.ts` to
  create the first admin account.

## Deploying (Neon + Vercel, both free tier)

1. **Database — Neon**
   - Create a project at [neon.tech](https://neon.tech) and copy its connection
     string (use the "pooled" connection string for `DATABASE_URL`).
   - Run the migration against it locally once, so you get real migration history
     instead of just `db push`:
     ```bash
     DATABASE_URL="<neon-connection-string>" npx prisma migrate dev --name init
     ```
   - Seed the production admin account:
     ```bash
     DATABASE_URL="<neon-connection-string>" ADMIN_NAME="..." ADMIN_EMAIL="..." ADMIN_PASSWORD="..." npx tsx prisma/seed.ts
     ```

2. **App — Vercel**
   - Push this repo to GitHub, then import it in [vercel.com](https://vercel.com).
   - Set these Environment Variables in the Vercel project settings:
     - `DATABASE_URL` — the Neon connection string
     - `SESSION_SECRET` — a fresh random secret (don't reuse the local dev one)
     - `NEXT_PUBLIC_SITE_URL` — the live URL (e.g. `https://your-app.vercel.app`), used
       for social share previews
   - Deploy. Vercel runs `prisma generate` automatically via the `postinstall`
     hook Prisma adds to `package.json`.
   - Future schema changes: run `npx prisma migrate dev --name <change>` locally
     against the Neon URL to create a migration file, commit it, then Vercel's
     build (or a manual `prisma migrate deploy`) applies it on release.

3. Log in as the seeded admin on the live URL and start approving members.
