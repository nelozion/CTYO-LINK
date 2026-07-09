# Cyto-Link — Softgen / Next.js + Supabase version

Migrated from Base44 to Next.js + Supabase, same approach as UK-Nigeria Cargo.
Every page and feature is preserved — only the backend plumbing changed.

## Good to know before you start

- **The Admin dashboard was already built in your original app** — it lives
  at `/Admin`, it just isn't linked anywhere in the site's navigation (you'd
  only find it by typing the URL directly, or now, by signing in and being
  marked as admin). Nothing needed to be built from scratch; it's converted
  and intact, with all 5 sections: Quotes, Shipments, Customer Search,
  Messages, Invoices.
- **This project shares a Supabase project with UK-Nigeria Cargo** (to avoid
  hitting Supabase's 2-free-project limit). Cyto-Link's tables are prefixed
  `cyto_` (`cyto_quotes`, `cyto_shipments`, `cyto_contacts`) and fully
  isolated via Row Level Security — neither site can read the other's data.
  This is easy to split into its own dedicated project later if you want to;
  ask any time.
- **Signups are shared between the two sites.** Since they use the same
  Supabase Auth pool, an account created on one site can technically log
  into the other's `/login` page too — they just won't see any data unless
  they interact with that specific site. This only matters for you as the
  site owner; it doesn't expose any customer data across sites.
- **The company logo is still loaded from Base44's own image hosting**
  (`media.base44.com`) in 3 places (Admin dashboard, login page, admin
  invoices). It should keep working, but for full independence from Base44,
  download that logo and place it in this project's `public/` folder, then
  swap the 3 URL references to a local path — happy to do this for you,
  just ask.
- **The customer-facing "Download Invoice" feature** used to call a
  Base44-hosted function that generated a styled HTML invoice. Since that
  server-side template wasn't included in your code export, I built a new
  equivalent (`/api/generate-invoice`) matching your brand colors — the
  layout is new, not a pixel copy of the original, so take a look and let
  me know if you'd like it adjusted.

## 1. Install dependencies

```bash
npm install
```

## 2. Environment variables — already filled in

`.env.local` is fully configured (reusing the same Supabase project and
Resend account as UK-Nigeria Cargo). Nothing to fill in here, though you're
welcome to set up a separate Resend account for Cyto-Link later if you'd
like separate sending domains/branding.

## 3. Run it locally to check everything

```bash
npm run dev
```

## 4. Create your first admin account

1. Go to `/login` and sign up with your own email.
2. In Supabase SQL Editor, run (replace with your real email):
   ```sql
   update public.profiles set role = 'admin' where email = 'you@example.com';
   ```
   (If you're already admin on UK-Nigeria Cargo with the same email, you're
   already admin here too, since it's the same `profiles` table.)
3. Sign out and back in, then visit `/Admin`.

## 5. Bringing this into Softgen

Same process as UK-Nigeria Cargo: push this folder to a new GitHub repo,
then use Softgen's **Import from GitHub**.
