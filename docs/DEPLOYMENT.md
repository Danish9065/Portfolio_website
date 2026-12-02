# Deployment

The production portfolio runs on Vercel from the `frontend/` directory using Node.js 22. The Vite app and the Vercel functions in `frontend/api/` use the same origin. Set the Vercel project's root directory to `frontend` so it picks up the functions and `frontend/vercel.json`. Leave `VITE_API_BASE_URL` unset for that setup.

## Environment

- Set `VITE_SITE_URL` to the canonical production origin and `VITE_SUPABASE_URL` to the full Supabase project URL.
- Set `VITE_SUPABASE_PUBLISHABLE_KEY` (or `VITE_SUPABASE_ANON_KEY`) for public reads and Supabase Auth. Set `SUPABASE_SERVICE_ROLE_KEY` as a server-only variable for the Vercel functions.
- Apply the migrations in `supabase/migrations/` to the same Supabase project and configure the home content. Create a Supabase Auth user and set `VITE_ADMIN_EMAILS` for admin access.
- For contact email, set `RESEND_API_KEY`, `RESEND_FROM_EMAIL` to a verified sender, and `CONTACT_RECEIVER_EMAIL` to the destination. Add the Gemini and Cloudinary settings from `frontend/.env.example` for chat and uploads. Keep private keys in server-only variables.

## Production checks

- `GET /api/health` returns `200` with `{"ok":true}` when the function is running.
- `GET /api/ready` checks that the function can read the homepage content from Supabase. It returns `503` when that content is unavailable.
- `GET /sitemap.xml` returns XML with the public pages and current project case studies.
- Open a public page and a project case study directly. Then visit an unknown URL and confirm it returns the branded `404` page.
- Submit a contact inquiry and confirm it appears in the admin inbox and reaches the configured email address.
