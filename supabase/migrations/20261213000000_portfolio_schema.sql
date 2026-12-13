-- ============================================================================
-- HASSAN ABDIKADIR PORTFOLIO — SUPABASE POSTGRESQL SCHEMA + RLS + INDEXES
-- ============================================================================

-- 1. Projects
CREATE TABLE IF NOT EXISTS public.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  subtitle text NOT NULL,
  category text NOT NULL,
  description text NOT NULL,
  long_desc text,
  image_url text,
  gif_url text,
  tech text[] NOT NULL DEFAULT '{}',
  stats jsonb DEFAULT '{}'::jsonb,
  case_study jsonb DEFAULT '{}'::jsonb,
  github_url text,
  live_url text,
  flagship boolean NOT NULL DEFAULT false,
  featured boolean NOT NULL DEFAULT false,
  gradient text,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 2. Skills
CREATE TABLE IF NOT EXISTS public.skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  category text NOT NULL,
  level integer NOT NULL CHECK (level BETWEEN 1 AND 100),
  color text,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 3. Experiences & Education
CREATE TABLE IF NOT EXISTS public.experiences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL CHECK (type IN ('work', 'education')),
  title text NOT NULL,
  org text NOT NULL,
  period text NOT NULL,
  description text NOT NULL,
  tags text[] NOT NULL DEFAULT '{}',
  gradient text,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 4. Certifications & Credentials
CREATE TABLE IF NOT EXISTS public.certifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  issuer text NOT NULL,
  year text NOT NULL,
  badge text,
  color text,
  category text NOT NULL,
  distinction text,
  serial_no text,
  image_url text,
  external_url text,
  video_url text,
  video_caption text,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 5. Articles / Engineering Insights
CREATE TABLE IF NOT EXISTS public.articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  title_so text,
  category text NOT NULL,
  category_so text,
  read_time text,
  read_time_so text,
  date_label text,
  snippet text NOT NULL,
  snippet_so text,
  content text NOT NULL,
  content_so text,
  gradient text,
  views integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 6. Testimonials
CREATE TABLE IF NOT EXISTS public.testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL,
  company text NOT NULL,
  text text NOT NULL,
  rating integer NOT NULL DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  avatar text,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 7. Contact Messages (Public INSERT, Admin-only SELECT/DELETE)
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(trim(name)) BETWEEN 2 AND 100),
  email text NOT NULL CHECK (char_length(trim(email)) BETWEEN 5 AND 160),
  subject text NOT NULL DEFAULT 'Portfolio Inquiry' CHECK (char_length(subject) <= 200),
  message text NOT NULL CHECK (char_length(trim(message)) BETWEEN 5 AND 5000),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 8. AI Chat History
CREATE TABLE IF NOT EXISTS public.chat_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL CHECK (char_length(session_id) BETWEEN 1 AND 100),
  user_message text NOT NULL CHECK (char_length(user_message) BETWEEN 1 AND 500),
  bot_response text NOT NULL,
  intent_detected text DEFAULT 'general',
  role_lens text DEFAULT 'all',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 9. System Telemetry & Sandbox Logs
CREATE TABLE IF NOT EXISTS public.telemetry_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  metric_name text NOT NULL,
  value text NOT NULL,
  category text NOT NULL DEFAULT 'user_interaction',
  details jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Indexes for fast queries
CREATE INDEX IF NOT EXISTS idx_projects_sort ON public.projects (sort_order, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_skills_cat_sort ON public.skills (category, sort_order);
CREATE INDEX IF NOT EXISTS idx_experiences_sort ON public.experiences (sort_order);
CREATE INDEX IF NOT EXISTS idx_certs_cat_sort ON public.certifications (category, sort_order);
CREATE INDEX IF NOT EXISTS idx_articles_slug ON public.articles (slug);
CREATE INDEX IF NOT EXISTS idx_chat_session_time ON public.chat_history (session_id, created_at ASC);
CREATE INDEX IF NOT EXISTS idx_telemetry_time ON public.telemetry_logs (created_at DESC);

-- Explicit Data API Grants
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON public.projects, public.skills, public.experiences, public.certifications, public.articles, public.testimonials TO anon, authenticated;
GRANT INSERT ON public.contact_messages, public.chat_history, public.telemetry_logs TO anon, authenticated;
GRANT SELECT ON public.telemetry_logs TO anon, authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;

-- Enable Row Level Security on EVERY exposed table
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.telemetry_logs ENABLE ROW LEVEL SECURITY;

-- Public Read Policies (Portfolio Showcase)
CREATE POLICY "Public read projects" ON public.projects FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read skills" ON public.skills FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read experiences" ON public.experiences FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read certifications" ON public.certifications FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read articles" ON public.articles FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read testimonials" ON public.testimonials FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read telemetry" ON public.telemetry_logs FOR SELECT TO anon, authenticated USING (true);

-- Public Insert Policies (Contact Form, AI Chat, Telemetry)
CREATE POLICY "Public submit contact" ON public.contact_messages FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Public insert chat" ON public.chat_history FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Public insert telemetry" ON public.telemetry_logs FOR INSERT TO anon, authenticated WITH CHECK (true);

-- Admin Write / Read Policies (via app_metadata.role = 'admin' ONLY)
CREATE POLICY "Admin read contact" ON public.contact_messages FOR SELECT TO authenticated
  USING (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "Admin delete contact" ON public.contact_messages FOR DELETE TO authenticated
  USING (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin manage projects" ON public.projects FOR ALL TO authenticated
  USING (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "Admin manage skills" ON public.skills FOR ALL TO authenticated
  USING (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "Admin manage experiences" ON public.experiences FOR ALL TO authenticated
  USING (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "Admin manage certifications" ON public.certifications FOR ALL TO authenticated
  USING (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "Admin manage articles" ON public.articles FOR ALL TO authenticated
  USING (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "Admin manage testimonials" ON public.testimonials FOR ALL TO authenticated
  USING (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
