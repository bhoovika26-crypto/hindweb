-- Hindustan Saw Mill & Wood Industries — Supabase PostgreSQL Schema
-- Run in Supabase SQL Editor or via `supabase db push`

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Admin Roles & Profiles
CREATE TABLE IF NOT EXISTS admin_roles (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  permissions JSONB NOT NULL DEFAULT '[]'::jsonb
);

CREATE TABLE IF NOT EXISTS admin_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  role_id TEXT NOT NULL REFERENCES admin_roles(id) DEFAULT 'super_admin',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Media Library
CREATE TABLE IF NOT EXISTS media_assets (
  id TEXT PRIMARY KEY,
  file_name TEXT NOT NULL,
  url TEXT NOT NULL,
  variants_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  caption TEXT NOT NULL DEFAULT '',
  alt_text TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'general',
  associated_target TEXT NOT NULL DEFAULT '',
  aspect_ratio TEXT NOT NULL DEFAULT '16:9',
  focal_point TEXT NOT NULL DEFAULT '50% 50%',
  display_order INTEGER NOT NULL DEFAULT 0,
  source_status TEXT NOT NULL CHECK (source_status IN ('placeholder', 'ai_generated', 'original')) DEFAULT 'placeholder',
  width INTEGER,
  height INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS media_usage_references (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  media_id TEXT NOT NULL REFERENCES media_assets(id) ON DELETE RESTRICT,
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  field_key TEXT NOT NULL,
  UNIQUE (media_id, entity_type, entity_id, field_key)
);

CREATE TABLE IF NOT EXISTS media_revisions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  media_id TEXT NOT NULL REFERENCES media_assets(id) ON DELETE CASCADE,
  previous_url TEXT NOT NULL,
  previous_meta JSONB NOT NULL,
  changed_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Website Pages & Visual Sections
CREATE TABLE IF NOT EXISTS website_pages (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  is_published BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS page_sections (
  id TEXT PRIMARY KEY,
  page_id TEXT NOT NULL REFERENCES website_pages(id) ON DELETE CASCADE,
  section_key TEXT NOT NULL,
  label TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_visible BOOLEAN NOT NULL DEFAULT true,
  background_token TEXT NOT NULL DEFAULT 'sage-mist',
  draft_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  published_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (page_id, section_key)
);

-- 4. Products & Wood Species
CREATE TABLE IF NOT EXISTS product_categories (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  short_description TEXT NOT NULL,
  hero_media_id TEXT REFERENCES media_assets(id),
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  category_id TEXT NOT NULL REFERENCES product_categories(id) ON DELETE CASCADE,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  short_description TEXT NOT NULL,
  full_description TEXT NOT NULL DEFAULT '',
  applications JSONB NOT NULL DEFAULT '[]'::jsonb,
  grades_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  specifications_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_available BOOLEAN NOT NULL DEFAULT true,
  is_published BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  media_id TEXT NOT NULL REFERENCES media_assets(id) ON DELETE RESTRICT,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  display_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS wood_species (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  summary TEXT NOT NULL,
  strength_durability TEXT NOT NULL,
  look_description TEXT NOT NULL,
  budget_tier TEXT NOT NULL,
  best_for TEXT NOT NULL,
  available_forms JSONB NOT NULL DEFAULT '[]'::jsonb,
  primary_media_id TEXT REFERENCES media_assets(id),
  grain_media_id TEXT REFERENCES media_assets(id),
  display_order INTEGER NOT NULL DEFAULT 0
);

-- 5. Hero & Scroll Journey Stages
CREATE TABLE IF NOT EXISTS hero_animation_stages (
  id TEXT PRIMARY KEY,
  stage_number INTEGER NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  description TEXT NOT NULL,
  media_id TEXT REFERENCES media_assets(id),
  is_visible BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER NOT NULL DEFAULT 0
);

-- 6. Blog Articles
CREATE TABLE IF NOT EXISTS blog_articles (
  id TEXT PRIMARY KEY,
  url_path TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content_html TEXT NOT NULL,
  cover_media_id TEXT REFERENCES media_assets(id),
  seo_title TEXT NOT NULL,
  meta_description TEXT NOT NULL,
  reading_minutes INTEGER NOT NULL DEFAULT 5,
  status TEXT NOT NULL CHECK (status IN ('draft', 'published')) DEFAULT 'published',
  published_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 7. FAQs & Testimonials
CREATE TABLE IF NOT EXISTS faqs (
  id TEXT PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  show_on_homepage BOOLEAN NOT NULL DEFAULT false,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name TEXT NOT NULL,
  city TEXT NOT NULL,
  quote TEXT NOT NULL,
  is_published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 8. Enquiries (Private)
CREATE TABLE IF NOT EXISTS enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  email TEXT NOT NULL,
  product_category TEXT NOT NULL,
  specific_product TEXT NOT NULL DEFAULT '',
  quantity TEXT NOT NULL DEFAULT '',
  delivery_location TEXT NOT NULL,
  message TEXT NOT NULL DEFAULT '',
  attachment_url TEXT DEFAULT '',
  status TEXT NOT NULL CHECK (status IN ('New', 'Contacted', 'Quotation Sent', 'Completed', 'Closed')) DEFAULT 'New',
  internal_notes TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 9. SEO, Redirects, Business & Appearance Settings
CREATE TABLE IF NOT EXISTS seo_metadata (
  page_path TEXT PRIMARY KEY,
  seo_title TEXT NOT NULL,
  meta_description TEXT NOT NULL,
  og_media_id TEXT REFERENCES media_assets(id),
  canonical_url TEXT NOT NULL,
  is_protected BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS url_redirects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_path TEXT UNIQUE NOT NULL,
  destination_path TEXT NOT NULL,
  status_code INTEGER NOT NULL DEFAULT 301,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS business_settings (
  id TEXT PRIMARY KEY DEFAULT 'default',
  company_name TEXT NOT NULL,
  established_year TEXT NOT NULL DEFAULT '1971',
  tagline TEXT NOT NULL,
  phone_primary TEXT NOT NULL,
  phone_secondary TEXT NOT NULL,
  email TEXT NOT NULL,
  whatsapp_number TEXT NOT NULL DEFAULT '',
  address TEXT NOT NULL,
  opening_hours TEXT NOT NULL DEFAULT 'Mon - Sat: 9:00 AM - 7:00 PM',
  map_embed_url TEXT NOT NULL DEFAULT '',
  directions_url TEXT NOT NULL DEFAULT '',
  instagram_url TEXT NOT NULL DEFAULT '',
  facebook_url TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS appearance_settings (
  id TEXT PRIMARY KEY DEFAULT 'default',
  logo_media_id TEXT REFERENCES media_assets(id),
  favicon_url TEXT NOT NULL DEFAULT '/favicon.ico',
  default_og_media_id TEXT REFERENCES media_assets(id),
  animation_speed TEXT NOT NULL CHECK (animation_speed IN ('slow', 'balanced', 'fast')) DEFAULT 'balanced',
  hero_poster_media_id TEXT REFERENCES media_assets(id),
  mobile_hero_media_id TEXT REFERENCES media_assets(id),
  hero_video_url TEXT NOT NULL DEFAULT '',
  promotional_banner TEXT NOT NULL DEFAULT '',
  footer_note TEXT NOT NULL DEFAULT 'Rooted in Mysuru. Connecting Across India.',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS content_revisions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  snapshot_json JSONB NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_page_sections_page ON page_sections(page_id, display_order);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id, display_order);
CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_revisions_entity ON content_revisions(entity_type, entity_id, created_at DESC);

-- Enable Row Level Security
ALTER TABLE admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE website_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE page_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE wood_species ENABLE ROW LEVEL SECURITY;
ALTER TABLE hero_animation_stages ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE seo_metadata ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE appearance_settings ENABLE ROW LEVEL SECURITY;

-- Public Read Policies (Published Content Only)
CREATE POLICY "Public read published media" ON media_assets FOR SELECT USING (true);
CREATE POLICY "Public read published pages" ON website_pages FOR SELECT USING (is_published = true);
CREATE POLICY "Public read visible sections" ON page_sections FOR SELECT USING (is_visible = true);
CREATE POLICY "Public read categories" ON product_categories FOR SELECT USING (is_published = true);
CREATE POLICY "Public read published products" ON products FOR SELECT USING (is_published = true);
CREATE POLICY "Public read wood species" ON wood_species FOR SELECT USING (true);
CREATE POLICY "Public read visible hero stages" ON hero_animation_stages FOR SELECT USING (is_visible = true);
CREATE POLICY "Public read published articles" ON blog_articles FOR SELECT USING (status = 'published');
CREATE POLICY "Public read published faqs" ON faqs FOR SELECT USING (is_published = true);
CREATE POLICY "Public read published testimonials" ON testimonials FOR SELECT USING (is_published = true);
CREATE POLICY "Public read seo" ON seo_metadata FOR SELECT USING (true);
CREATE POLICY "Public read business settings" ON business_settings FOR SELECT USING (true);
CREATE POLICY "Public read appearance" ON appearance_settings FOR SELECT USING (true);

-- Public Enquiry Insert Only
CREATE POLICY "Public submit enquiry" ON enquiries FOR INSERT WITH CHECK (true);

-- Admin Full Access Helper
CREATE OR REPLACE FUNCTION is_admin_user() RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM admin_profiles WHERE id = auth.uid() AND is_active = true
  );
$$ LANGUAGE sql SECURITY DEFINER;

CREATE POLICY "Admin manage all enquiries" ON enquiries FOR ALL USING (is_admin_user()) WITH CHECK (is_admin_user());
CREATE POLICY "Admin manage media" ON media_assets FOR ALL USING (is_admin_user()) WITH CHECK (is_admin_user());
CREATE POLICY "Admin manage sections" ON page_sections FOR ALL USING (is_admin_user()) WITH CHECK (is_admin_user());
CREATE POLICY "Admin manage products" ON products FOR ALL USING (is_admin_user()) WITH CHECK (is_admin_user());
CREATE POLICY "Admin manage articles" ON blog_articles FOR ALL USING (is_admin_user()) WITH CHECK (is_admin_user());
CREATE POLICY "Admin manage faqs" ON faqs FOR ALL USING (is_admin_user()) WITH CHECK (is_admin_user());
CREATE POLICY "Admin manage testimonials" ON testimonials FOR ALL USING (is_admin_user()) WITH CHECK (is_admin_user());
CREATE POLICY "Admin manage settings" ON business_settings FOR ALL USING (is_admin_user()) WITH CHECK (is_admin_user());
CREATE POLICY "Admin manage appearance" ON appearance_settings FOR ALL USING (is_admin_user()) WITH CHECK (is_admin_user());
CREATE POLICY "Admin manage seo" ON seo_metadata FOR ALL USING (is_admin_user()) WITH CHECK (is_admin_user());
