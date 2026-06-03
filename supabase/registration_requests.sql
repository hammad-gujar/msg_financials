-- ═══════════════════════════════════════════════════════════════
--  MSG Financials — Registration Requests Table
--  Run in Supabase SQL Editor
-- ═══════════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS registration_requests (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name    TEXT NOT NULL,
  email        TEXT NOT NULL,
  whatsapp     TEXT NOT NULL,
  city         TEXT,
  plan         TEXT NOT NULL DEFAULT 'monthly' CHECK (plan IN ('monthly', 'yearly')),
  message      TEXT,
  status       TEXT NOT NULL DEFAULT 'pending'
               CHECK (status IN ('pending', 'contacted', 'completed', 'rejected')),
  admin_notes  TEXT,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- Anyone can insert (public form submission)
ALTER TABLE registration_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "registrations: public insert"
  ON registration_requests FOR INSERT
  WITH CHECK (true);

CREATE POLICY "registrations: admin full access"
  ON registration_requests FOR ALL
  USING (public.get_my_role() = 'admin');
