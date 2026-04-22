# DSP Duke

Chapter website + private member portal for **Delta Sigma Pi, Duke University**.

- **Public marketing site**: chapter overview, cardinal pillars, recruitment, alumni teaser, contact.
- **Gated member portal** (`/portal`): Google sign-in via Supabase Auth, alumni directory, chapter resources.
- **Stack**: Next.js 16 (App Router) · Tailwind v4 · TypeScript · Supabase (Postgres + Auth + Storage).

> This scaffold is the starting point. Real chapter content, branding refinements, and
> actual alumni records should replace the placeholders before it goes out.

---

## 1. Local setup

```bash
cd ~/Documents/GitHub/DukeDSP
npm install       # already done during scaffold
cp .env.local.example .env.local
```

Fill in `.env.local` with values from your Supabase project (see next section).

Run the dev server:

```bash
npm run dev
# http://localhost:3000
```

## 2. Supabase setup

1. Create a free project at [supabase.com](https://supabase.com).
2. Copy **Project URL** and **anon key** (Project Settings → API) into `.env.local`.
3. Run the schema: open **SQL Editor** → paste the contents of
   [`supabase/migrations/0001_init.sql`](supabase/migrations/0001_init.sql) → Run.
4. Create a **private** Storage bucket named `resources`
   (Storage → New bucket → name `resources`, public off).
5. Apply the storage policies shown in the comment block at the bottom of the
   migration file.

### Seed yourself as a member

In the Supabase SQL editor:

```sql
insert into public.members (email, full_name, role)
values ('you@duke.edu', 'Your Name', 'admin');
```

Without a row in `members`, the RLS policies will hide everything — that's how
the directory stays private.

## 3. Google OAuth (via Supabase)

1. **Supabase dashboard** → Authentication → Providers → Google → enable.
2. Create OAuth credentials in [Google Cloud Console](https://console.cloud.google.com):
   - Authorized redirect URI: `https://<your-project-ref>.supabase.co/auth/v1/callback`
3. Paste the client ID + secret into Supabase.
4. Under Authentication → URL Configuration, add:
   - Site URL: `http://localhost:3000` (add production URL later).
   - Additional redirect URL: `http://localhost:3000/auth/callback`.

Sign in at <http://localhost:3000/auth/login>. If your email is in `public.members`,
the `/portal` pages will populate.

## 4. Project layout

```
proxy.ts                          # Next 16 "proxy" (formerly middleware) — refreshes session & gates /portal
src/
  app/
    page.tsx                      # public homepage
    layout.tsx                    # root layout (fonts, metadata)
    globals.css                   # Tailwind v4 tokens (Duke navy / DSP gold / purple)
    auth/
      login/page.tsx              # Google sign-in screen
      callback/route.ts           # OAuth code exchange
      signout/route.ts            # POST → sign out
    portal/
      layout.tsx                  # gated shell (checks supabase.auth.getUser)
      page.tsx                    # portal home
      alumni/page.tsx             # alumni directory (reads public.alumni)
      resources/page.tsx          # resources (reads public.resources + signed URLs)
  components/
    SiteNav.tsx, SiteFooter.tsx
    home/                         # Hero, About, Pillars, Recruitment, AlumniTeaser, Contact
  lib/supabase/
    client.ts                     # createBrowserClient
    server.ts                     # createServerClient (uses next/headers cookies)
    proxy.ts                      # session refresh used from proxy.ts
supabase/migrations/
  0001_init.sql                   # members, alumni, resources + RLS + is_member()
```

## 5. Notes

- **Auth gate**: `proxy.ts` redirects unauthenticated visitors from `/portal/*`
  to `/auth/login`. The portal layout also re-checks `getUser()` before rendering,
  so even if the proxy is bypassed the page won't leak data.
- **Authorization**: table access is gated by the `is_member()` Postgres
  function — "is the JWT email present in `public.members`?" Admins can write.
- **Next.js 16 change**: this project uses `proxy.ts` at the repo root, not
  `middleware.ts`. `cookies()` is async.

## 6. Deploy

Recommended: [Vercel](https://vercel.com). Add the three env vars from
`.env.local` to the project, set the Supabase auth **Site URL** and redirect
URL to the production domain, and you're live.
