-- ═══════════════════════════════════════════════════════════════
--  MSG FINANCIALS — Database Schema
--  Run this in your Supabase SQL Editor (Dashboard → SQL Editor)
-- ═══════════════════════════════════════════════════════════════

-- ─────────────────────────────────────────
-- PROFILES (extends Supabase auth.users)
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS profiles (
  id               UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name        TEXT,
  phone            TEXT,
  role             TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('admin', 'member')),
  is_active        BOOLEAN NOT NULL DEFAULT true,
  preferred_locale TEXT NOT NULL DEFAULT 'en' CHECK (preferred_locale IN ('en', 'ur')),
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

-- Auto-create a profile row when a new auth user is created
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name')
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();


-- ─────────────────────────────────────────
-- SUBSCRIPTION PLANS
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS subscription_plans (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name_en        TEXT NOT NULL DEFAULT 'Standard Plan',
  name_ur        TEXT NOT NULL DEFAULT 'سٹینڈرڈ پلان',
  monthly_price  NUMERIC(10,2) DEFAULT 2500,
  yearly_price   NUMERIC(10,2) DEFAULT 25000,
  currency       TEXT DEFAULT 'PKR',
  is_active      BOOLEAN DEFAULT true,
  updated_at     TIMESTAMPTZ DEFAULT NOW()
);

-- Seed default plan
INSERT INTO subscription_plans (name_en, name_ur, monthly_price, yearly_price)
VALUES ('Standard Plan', 'سٹینڈرڈ پلان', 2500, 25000)
ON CONFLICT DO NOTHING;


-- ─────────────────────────────────────────
-- SUBSCRIPTIONS
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS subscriptions (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  plan_id        UUID REFERENCES subscription_plans(id),
  billing_cycle  TEXT CHECK (billing_cycle IN ('monthly', 'yearly')),
  starts_at      TIMESTAMPTZ NOT NULL,
  expires_at     TIMESTAMPTZ NOT NULL,
  is_active      BOOLEAN DEFAULT true,
  notes          TEXT,
  created_by     UUID REFERENCES profiles(id),
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_subscriptions_user ON subscriptions(user_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_active ON subscriptions(is_active, expires_at);


-- ─────────────────────────────────────────
-- FEATURE FLAGS
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS feature_flags (
  key         TEXT PRIMARY KEY,
  value       BOOLEAN NOT NULL DEFAULT true,
  label_en    TEXT,
  label_ur    TEXT,
  updated_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_by  UUID REFERENCES profiles(id)
);

-- Seed flags
INSERT INTO feature_flags (key, value, label_en, label_ur)
VALUES ('signals_enabled', true, 'Trading Signals', 'ٹریڈنگ سگنلز')
ON CONFLICT (key) DO NOTHING;


-- ─────────────────────────────────────────
-- BLOG POSTS
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS posts (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug         TEXT UNIQUE NOT NULL,
  title_en     TEXT,
  title_ur     TEXT,
  body_en      TEXT,
  body_ur      TEXT,
  excerpt_en   TEXT,
  excerpt_ur   TEXT,
  cover_image  TEXT,
  category     TEXT CHECK (category IN ('analysis', 'forecast', 'education')),
  status       TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  published_at TIMESTAMPTZ,
  author_id    UUID REFERENCES profiles(id),
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_posts_status ON posts(status, published_at DESC);


-- ─────────────────────────────────────────
-- COURSES
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS courses (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug            TEXT UNIQUE NOT NULL,
  title_en        TEXT,
  title_ur        TEXT,
  description_en  TEXT,
  description_ur  TEXT,
  cover_image     TEXT,
  price           NUMERIC(10,2) DEFAULT 0,
  currency        TEXT DEFAULT 'PKR',
  mode            TEXT DEFAULT 'both' CHECK (mode IN ('online', 'physical', 'both')),
  status          TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  sort_order      INTEGER DEFAULT 0,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);


-- ─────────────────────────────────────────
-- TRADING SIGNALS
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS signals (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  asset          TEXT NOT NULL,
  direction      TEXT NOT NULL CHECK (direction IN ('buy', 'sell')),
  entry_price    NUMERIC(12,5),
  stop_loss      NUMERIC(12,5),
  take_profit_1  NUMERIC(12,5),
  take_profit_2  NUMERIC(12,5),
  take_profit_3  NUMERIC(12,5),
  status         TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'closed', 'cancelled')),
  result         TEXT CHECK (result IN ('win', 'loss', 'breakeven')),
  notes_en       TEXT,
  notes_ur       TEXT,
  is_published   BOOLEAN DEFAULT false,
  published_at   TIMESTAMPTZ,
  created_by     UUID REFERENCES profiles(id),
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_signals_published ON signals(is_published, created_at DESC);


-- ─────────────────────────────────────────
-- VIDEOS (YouTube embeds)
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS videos (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en    TEXT,
  title_ur    TEXT,
  youtube_id  TEXT NOT NULL,
  placement   TEXT DEFAULT 'hero',
  is_active   BOOLEAN DEFAULT true,
  sort_order  INTEGER DEFAULT 0,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);


-- ─────────────────────────────────────────
-- SITE SETTINGS
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS site_settings (
  key        TEXT PRIMARY KEY,
  value      TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed default settings
INSERT INTO site_settings (key, value) VALUES
  ('ticker_text',       'GOLD HITS NEW PEAK · MARKET VOLATILITY INCREASES · FOREX RATES UPDATE · FED RATE DECISION AWAITS · OIL UP 2%'),
  ('mentor_image_url',  NULL),
  ('mentor_bio_en',     NULL),
  ('mentor_bio_ur',     NULL),
  ('contact_phone',     '+92-XXX-XXXXXXX'),
  ('contact_email',     'info@msgfinancials.com'),
  ('contact_address_en','Sultan Plaza, Mandi Bahauddin'),
  ('contact_address_ur','سلطان پلازہ، منڈی بہاؤالدین')
ON CONFLICT (key) DO NOTHING;


-- ═══════════════════════════════════════════════════════════════
--  ROW LEVEL SECURITY (RLS)
-- ═══════════════════════════════════════════════════════════════

-- Enable RLS on all tables
ALTER TABLE profiles          ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscription_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions      ENABLE ROW LEVEL SECURITY;
ALTER TABLE feature_flags      ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts               ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses             ENABLE ROW LEVEL SECURITY;
ALTER TABLE signals             ENABLE ROW LEVEL SECURITY;
ALTER TABLE videos              ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings       ENABLE ROW LEVEL SECURITY;


-- Helper function: get current user's role without triggering RLS recursion
-- SECURITY DEFINER runs as the function owner (bypasses RLS on profiles)
CREATE OR REPLACE FUNCTION public.get_my_role()
RETURNS TEXT AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- ── PROFILES ──
CREATE POLICY "profiles: users read own" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "profiles: users update own" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Uses get_my_role() to avoid infinite recursion (policy querying its own table)
CREATE POLICY "profiles: admin full access" ON profiles
  FOR ALL USING (public.get_my_role() = 'admin');


-- ── SUBSCRIPTION PLANS (public read) ──
CREATE POLICY "plans: public read active" ON subscription_plans
  FOR SELECT USING (is_active = true);

CREATE POLICY "plans: admin full access" ON subscription_plans
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );


-- ── SUBSCRIPTIONS ──
CREATE POLICY "subscriptions: users read own" ON subscriptions
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "subscriptions: admin full access" ON subscriptions
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );


-- ── FEATURE FLAGS (authenticated read) ──
CREATE POLICY "flags: authenticated read" ON feature_flags
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "flags: admin write" ON feature_flags
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );


-- ── POSTS ──
CREATE POLICY "posts: public read published" ON posts
  FOR SELECT USING (status = 'published');

CREATE POLICY "posts: admin full access" ON posts
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );


-- ── COURSES ──
CREATE POLICY "courses: public read published" ON courses
  FOR SELECT USING (status = 'published');

CREATE POLICY "courses: admin full access" ON courses
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );


-- ── SIGNALS (subscribers only, when flag is enabled) ──
CREATE POLICY "signals: subscriber read" ON signals
  FOR SELECT USING (
    is_published = true
    AND (
      -- signals feature flag must be ON
      EXISTS (
        SELECT 1 FROM feature_flags
        WHERE key = 'signals_enabled' AND value = true
      )
    )
    AND (
      -- user must have an active, non-expired subscription
      EXISTS (
        SELECT 1 FROM subscriptions s
        JOIN profiles p ON p.id = s.user_id
        WHERE p.id = auth.uid()
          AND s.is_active = true
          AND s.expires_at > NOW()
          AND p.is_active = true
      )
    )
  );

CREATE POLICY "signals: admin full access" ON signals
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );


-- ── VIDEOS (public read active) ──
CREATE POLICY "videos: public read active" ON videos
  FOR SELECT USING (is_active = true);

CREATE POLICY "videos: admin full access" ON videos
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );


-- ── SITE SETTINGS (public read) ──
CREATE POLICY "settings: public read" ON site_settings
  FOR SELECT USING (true);

CREATE POLICY "settings: admin write" ON site_settings
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );


-- ═══════════════════════════════════════════════════════════════
--  SEED YOUR FIRST ADMIN USER
--  After running this schema, do the following:
--  1. Create a user via Supabase Auth dashboard (or sign up)
--  2. Run: UPDATE profiles SET role = 'admin' WHERE id = '<your-user-uuid>';
-- ═══════════════════════════════════════════════════════════════
