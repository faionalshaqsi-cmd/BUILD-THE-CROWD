# BUILD THE CROWD (drawing edition)
Flow: name → drawing board (3 pens + colours) → "انتهيت" → drawing joins the live crowd on `/screen`.
Routes: `/` · `/screen` (F / double-click = fullscreen) · `/admin`
Works in any browser, no Claude login needed — but it must be deployed (Vercel + Supabase, both have free tiers):
1. supabase.com → New project → SQL editor → run `supabase/schema.sql`.
2. Settings → API: copy Project URL, anon key, service_role key.
3. Push this folder to GitHub → vercel.com → Import → add env vars from `.env.example` (+ ADMIN_PASSWORD) → Deploy.
4. Your link is `https://<project>.vercel.app/` — put that in the QR code.
