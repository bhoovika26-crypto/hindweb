# Database Schema — Hindustan Saw Mill & Wood Industries

## Overview
Designed for **Supabase PostgreSQL** with Row Level Security (RLS), Supabase Auth, and Supabase Storage (`media` bucket). When Supabase environment variables are not yet configured locally, the application uses a structured JSON persistence layer (`.data/cms-store.json`) with identical schema semantics so all CMS, Media Library, Enquiry, and Revision features work out of the box.

## Core Tables
1. **`admin_roles` & `admin_profiles`**: Role-based access control (`super_admin`, `editor`, `enquiry_manager`) linked to `auth.users`.
2. **`media_assets`**: Central registry for every photograph (`id`, `file_name`, `url`, `variants_json`, `title`, `description`, `caption`, `alt_text`, `category`, `associated_target`, `aspect_ratio`, `focal_point`, `display_order`, `source_status` [`placeholder` | `ai_generated` | `original`], `created_at`).
3. **`media_usage_references`**: Tracks which page section, product, blog article, or hero stage uses each `media_id` so the admin sees usage counts and is prevented from accidentally deleting active published photos.
4. **`media_revisions`**: Stores previous versions of replaced media assets for one-click restoration.
5. **`website_pages` & `page_sections`**: Visual section-based CMS with `draft_json`, `published_json`, `is_visible`, `display_order`, `background_token`, and `status`.
6. **`product_categories`, `products`, `product_images`, `product_specifications`, `wood_species`**: Full catalogue for Round Logs, Wooden Planks, Construction Materials, and Shuttering Plywood & Readyboards.
7. **`hero_animation_stages`**: 8-stage illustrative timber journey (image, heading, description, order, visibility, speed preset).
8. **`blog_articles`**: Full rich-text HTML (sanitized), cover `media_id`, reading time, table of contents, SEO fields, `status` (`draft` | `published`).
9. **`faqs`**: General & homepage FAQs with ordering and publish toggle.
10. **`testimonials`**: Strictly admin-added genuine customer reviews; hidden publicly when empty.
11. **`enquiries`**: Private customer quote requests (`full_name`, `mobile`, `email`, `category`, `specific_product`, `quantity`, `delivery_location`, `message`, `attachment_url`, `status`, `internal_notes`).
12. **`seo_metadata` & `url_redirects`**: Per-route SEO titles, meta descriptions, OG images, canonical URLs, and 301 redirect rules.
13. **`business_settings` & `appearance_settings`**: Centralized contact details, WhatsApp, map coordinates, logo `media_id`, favicon, and palette presets.
14. **`content_revisions`**: Timestamped snapshots of page sections, products, and blog articles for one-click restore.
