# Implementation Plan — Hindustan Saw Mill & Wood Industries

## Architecture Overview
- **Framework:** Next.js (App Router, TypeScript, Tailwind CSS)
- **Animation & 3D:** GSAP + ScrollTrigger, Lenis, Motion, Lucide Icons
- **Database & Storage:** Supabase PostgreSQL + Supabase Auth + Supabase Storage, paired with a seamless local persistent CMS store (`.data/cms-store.json`) when Supabase environment variables are not yet configured, so all CMS, Media Library, Visual Page Editor, Blog, FAQ, and Enquiry features work end-to-end immediately and deploy cleanly to Supabase + Vercel.
- **Rich Text Editor:** Tiptap (with HTML sanitization)
- **Validation:** React Hook Form + Zod

## Phases
1. **Research & Asset Analysis:** Complete PDF mapping (`CONTENT_MAPPING.md`, `SEO_MAPPING.md`).
2. **Design System:** Tokens in `globals.css`, Google Fonts (`Cormorant Garamond`, `Manrope`), reusable editorial & UI components.
3. **AI Image Generation:** Generate 30+ photorealistic timber, machinery, product, interior, and editorial images into `public/media/` and register all metadata in `IMAGE_GENERATION_MANIFEST.md` and the Media Library database.
4. **Database & CMS Layer:** Full SQL migrations (`supabase/migrations/`) + unified repository + auth + image upload API (`/api/media/upload`, `/api/cms/*`, `/api/enquiries`).
5. **Public Multi-Page Website:** All 12+ required PDF routes with exact SEO metadata, JSON-LD, sitemap, robots.txt, cinematic hero, 8-stage wood journey, photo pop-outs, custom cursor, wood explorer, texture magnifier, lightbox, and enquiry system.
6. **Admin Dashboard (`/admin/` & `/admin/login/`):** Visual section-based page editor, advanced media library with AI-vs-Original filter and one-click section/global photo replacement, hero & animation media manager, product CRUD, Tiptap blog editor, FAQ manager, review manager, enquiry inbox with CSV export, SEO manager, business details, appearance settings, and revision restore.
7. **Browser Verification & Optimization:** Full desktop/tablet/mobile Playwright/browser inspection, end-to-end functional testing, production `next build`, and deployment documentation.
