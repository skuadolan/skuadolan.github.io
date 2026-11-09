-- ==============================================================================
-- Migrasi: 20261109000000_community_schema.sql
-- Domain: Dynamic Community Landing Page (Skuad Production)
-- Engine: PostgreSQL (Supabase / Supabase BaaS)
-- ==============================================================================

-- 1. Tabel: community_events
CREATE TABLE IF NOT EXISTS community_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(255) NOT NULL UNIQUE,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  cover_image_url TEXT,
  discipline VARCHAR(32) NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'draft',
  format VARCHAR(32) NOT NULL DEFAULT 'online',
  location_name VARCHAR(255) NOT NULL,
  event_date TIMESTAMPTZ NOT NULL,
  rsvp_url TEXT,
  recording_url TEXT,
  speakers JSONB NOT NULL DEFAULT '[]'::jsonb,
  tags TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),

  -- Constraint Checks
  CONSTRAINT check_event_discipline CHECK (discipline IN ('tech', 'game_dev', 'creative')),
  CONSTRAINT check_event_status CHECK (status IN ('draft', 'upcoming', 'registration_open', 'ongoing', 'completed', 'cancelled')),
  CONSTRAINT check_event_format CHECK (format IN ('online', 'offline', 'hybrid'))
);

CREATE INDEX IF NOT EXISTS idx_community_events_status_date ON community_events (status, event_date DESC);
CREATE INDEX IF NOT EXISTS idx_community_events_discipline ON community_events (discipline);

-- 2. Tabel: community_projects
CREATE TABLE IF NOT EXISTS community_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(255) NOT NULL UNIQUE,
  title VARCHAR(255) NOT NULL,
  tagline VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  thumbnail_url TEXT,
  discipline VARCHAR(32) NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'active',
  featured BOOLEAN NOT NULL DEFAULT false,
  demo_url TEXT,
  repo_url TEXT,
  tags TEXT[] NOT NULL DEFAULT '{}',
  contributors JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),

  -- Constraint Checks
  CONSTRAINT check_project_discipline CHECK (discipline IN ('tech', 'game_dev', 'creative')),
  CONSTRAINT check_project_status CHECK (status IN ('active', 'archived', 'featured'))
);

CREATE INDEX IF NOT EXISTS idx_community_projects_discipline_status ON community_projects (discipline, status);
CREATE INDEX IF NOT EXISTS idx_community_projects_featured ON community_projects (featured) WHERE featured = true;

-- 3. Tabel: squad_members
CREATE TABLE IF NOT EXISTS squad_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  role VARCHAR(255) NOT NULL,
  bio TEXT NOT NULL,
  avatar_url TEXT NOT NULL,
  discipline VARCHAR(32) NOT NULL,
  social_links JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_core BOOLEAN NOT NULL DEFAULT false,
  order_index INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),

  -- Constraint Checks
  CONSTRAINT check_member_discipline CHECK (discipline IN ('tech', 'game_dev', 'creative')),
  CONSTRAINT check_member_order_index CHECK (order_index >= 0)
);

CREATE INDEX IF NOT EXISTS idx_squad_members_order ON squad_members (order_index ASC);
CREATE INDEX IF NOT EXISTS idx_squad_members_core ON squad_members (is_core) WHERE is_core = true;

-- 4. Tabel: community_resources
CREATE TABLE IF NOT EXISTS community_resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(255) NOT NULL UNIQUE,
  title VARCHAR(255) NOT NULL,
  excerpt TEXT NOT NULL,
  content_url TEXT,
  category VARCHAR(32) NOT NULL,
  discipline VARCHAR(32) NOT NULL,
  author VARCHAR(255) NOT NULL,
  read_time_minutes INTEGER NOT NULL DEFAULT 5,
  tags TEXT[] NOT NULL DEFAULT '{}',
  published_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),

  -- Constraint Checks
  CONSTRAINT check_resource_category CHECK (category IN ('article', 'tutorial', 'asset', 'boilerplate')),
  CONSTRAINT check_resource_discipline CHECK (discipline IN ('tech', 'game_dev', 'creative')),
  CONSTRAINT check_resource_read_time CHECK (read_time_minutes > 0)
);

CREATE INDEX IF NOT EXISTS idx_community_resources_cat_disc ON community_resources (category, discipline);
CREATE INDEX IF NOT EXISTS idx_community_resources_published ON community_resources (published_at DESC);

-- 5. Tabel: community_metrics
CREATE TABLE IF NOT EXISTS community_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key VARCHAR(64) NOT NULL UNIQUE,
  label VARCHAR(128) NOT NULL,
  value BIGINT NOT NULL DEFAULT 0,
  prefix VARCHAR(16) DEFAULT '',
  suffix VARCHAR(16) DEFAULT '',
  order_index INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),

  -- Constraint Checks
  CONSTRAINT check_metric_value CHECK (value >= 0),
  CONSTRAINT check_metric_order CHECK (order_index >= 0)
);

CREATE INDEX IF NOT EXISTS idx_community_metrics_order ON community_metrics (order_index ASC);

-- ==============================================================================
-- KEAMANAN: ROW LEVEL SECURITY (RLS) & ACCESS CONTROL
-- ==============================================================================

ALTER TABLE community_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE squad_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_metrics ENABLE ROW LEVEL SECURITY;

-- 1. Policy Read-Only untuk Pengunjung Publik (Anonim)
-- Publik hanya boleh membaca entitas yang BUKAN status 'draft'
CREATE POLICY "Public can view published events"
  ON community_events FOR SELECT
  TO anon, authenticated
  USING (status != 'draft');

CREATE POLICY "Public can view active/featured projects"
  ON community_projects FOR SELECT
  TO anon, authenticated
  USING (status IN ('active', 'featured'));

CREATE POLICY "Public can view squad members"
  ON squad_members FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can view community resources"
  ON community_resources FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can view community metrics"
  ON community_metrics FOR SELECT
  TO anon, authenticated
  USING (true);

-- 2. Policy Full Access untuk Pengurus (Authenticated Admin)
CREATE POLICY "Admins have full CRUD on community_events"
  ON community_events FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admins have full CRUD on community_projects"
  ON community_projects FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admins have full CRUD on squad_members"
  ON squad_members FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admins have full CRUD on community_resources"
  ON community_resources FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admins have full CRUD on community_metrics"
  ON community_metrics FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);
