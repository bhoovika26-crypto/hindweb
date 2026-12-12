# Deployment Guide — Hindustan Saw Mill & Wood Industries

## 1. Local Development
```bash
npm install
npm run dev
```
Open `http://localhost:3000` (automatically redirects to `/timber-suppliers-mysuru/`).

## 2. Environment Variables (`.env.local` / Vercel)
```env
NEXT_PUBLIC_SITE_URL=https://hindustansawmill.in

# Required for admin photo uploads and persistent CMS storage
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key

# Optional: Pre-configure Admin Login via Environment
ADMIN_EMAIL=admin@hindustansawmill.in
ADMIN_PASSWORD=your-strong-password
ADMIN_SESSION_SECRET=random-64-char-hex-string
```

## 3. Supabase PostgreSQL Setup
1. Create a new Supabase project.
2. Open the **SQL Editor** and run `supabase/migrations/001_initial_schema.sql`.
3. Create a public Storage bucket named `media` for uploaded images.
4. Never expose `SUPABASE_SERVICE_ROLE_KEY` to `NEXT_PUBLIC_*` variables.

## 4. Production Build & Vercel Deployment
```bash
npm run build
npm start
```
Push the repository to GitHub and import into Vercel with the environment variables above.
