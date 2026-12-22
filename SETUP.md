# Team SRK Muzaffarpur — custom website starter

This is a real custom website project (not a single HTML page). It uses:
- Vite for the website frontend
- Supabase Auth for admin sign-in
- Supabase Postgres + Row Level Security for content permissions
- Supabase Storage for admin-uploaded images

## Important before going live
The website is not live yet. You must connect a Supabase project and deploy the site. Do not put a Supabase `service_role` key in this frontend project. Only the publishable/anon key belongs in `.env`.

Because this site includes public contact information and admin identities, confirm the admins' permission before publishing personal phone numbers or other private details. This starter intentionally does not publish a mobile number.

## 1. Create the backend
1. With a parent/guardian or trusted adult if needed, create a Supabase project at https://supabase.com/.
2. Open the project's SQL Editor.
3. Run all of `supabase/schema.sql`.
4. Open Project Settings → API (or API Keys) and copy the Project URL and publishable/anon key.
5. Copy `.env.example` to a new file named `.env` and fill in:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

## 2. Create admin accounts
1. In Supabase Dashboard → Authentication → Users, create/invite the first admin's email account.
2. Repeat for the second admin.
3. Copy each user's UUID from Authentication → Users.
4. In SQL Editor, run this, replacing the sample UUIDs and names with the real values:

```sql
insert into public.admin_users (user_id, display_name)
values
  ('PASTE_ASAD_USER_UUID_HERE', 'ASAD'),
  ('PASTE_SHAHNAWAZ_USER_UUID_HERE', 'SHAHNAWAZ SALIM');
```

Use unique email addresses controlled by the respective admins. Set strong, unique passwords and enable MFA in Supabase if available. Do not share passwords in group chats.

## 3. Run locally
Install Node.js (LTS), then in this folder:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Public site: `/`. Admin login: `/#admin`.

To make a production build:

```bash
npm run build
```

The generated production files are in `dist/`.

## 4. Deploy and connect a domain
1. Push this project to a private GitHub repository.
2. Deploy the repository with Vercel or Netlify.
3. Add the same two `VITE_SUPABASE_...` environment variables in the hosting provider's project settings.
4. Redeploy after adding environment variables.
5. Buy/register a domain name you control and connect it in the hosting provider's Domains settings.
6. In Supabase Authentication → URL Configuration, set the production site URL and allowed redirect URLs to your real domain.

Do not share hosting or Supabase passwords with anyone. Keep recovery email and billing ownership with the responsible adult/site owner.

## Admin features included
- Email/password sign-in (no public registration)
- Admin membership check against `admin_users`
- Publish announcements, events and gallery posts
- Upload image files to the `site-media` bucket
- Delete published content
- Row Level Security policies enforce admin-only write access

## Current limitations / next build items
- This starter is the secure foundation, not a fully hosted/live service.
- It currently supports image uploads (not video uploads).
- Admin can publish and delete posts; edit-in-place and richer gallery ordering can be added next.
- Replace any placeholder profile links or wording only after confirming the correct official links.
