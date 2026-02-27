/*
  # Complete Database Schema - Zid App Boilerplate

  This migration creates the complete database schema including:
  - stores table with OAuth credentials
  - stores_safe view for frontend access
  - RLS policies for secure data access
  - Triggers for automatic timestamp updates

  Security Model:
  - RLS enabled on stores table
  - Service role (Edge Functions) has full access
  - Authenticated users can only access their own stores
  - Frontend uses stores_safe view (no token exposure)
*/

-- ============================================================================
-- TABLE: stores
-- ============================================================================

CREATE TABLE IF NOT EXISTS stores (
  store_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id text NOT NULL,
  client_secret text NOT NULL,
  authorization_token text,
  access_token text,
  refresh_token text,
  token_expiry timestamptz,
  webhook_id text,
  store_name text,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT stores_client_id_client_secret_key UNIQUE (client_id, client_secret)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_stores_user_id ON stores(user_id);
CREATE INDEX IF NOT EXISTS idx_stores_client_credentials ON stores(client_id, client_secret);

-- ============================================================================
-- SECURITY: Row Level Security (RLS)
-- ============================================================================

ALTER TABLE stores ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Users can view own stores" ON stores;
DROP POLICY IF EXISTS "Users can insert own stores" ON stores;
DROP POLICY IF EXISTS "Users can update own stores" ON stores;
DROP POLICY IF EXISTS "Users can delete own stores" ON stores;
DROP POLICY IF EXISTS "Service role full access" ON stores;

-- Policy: Users can view their own stores
CREATE POLICY "Users can view own stores"
  ON stores FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Policy: Users can insert their own stores
CREATE POLICY "Users can insert own stores"
  ON stores FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Policy: Users can update their own stores
CREATE POLICY "Users can update own stores"
  ON stores FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Policy: Users can delete their own stores
CREATE POLICY "Users can delete own stores"
  ON stores FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Policy: Service role has full access (for Edge Functions)
CREATE POLICY "Service role full access"
  ON stores
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- ============================================================================
-- FUNCTION: Automatic timestamp updates
-- ============================================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS update_stores_updated_at ON stores;

-- Trigger: Auto-update updated_at on stores table
CREATE TRIGGER update_stores_updated_at
  BEFORE UPDATE ON stores
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- VIEW: stores_safe (Frontend-safe view without sensitive tokens)
-- ============================================================================

DROP VIEW IF EXISTS stores_safe;

CREATE VIEW stores_safe
WITH (security_barrier = true) AS
SELECT
  store_id,
  store_name,
  user_id,
  token_expiry,
  webhook_id,
  created_at,
  updated_at
FROM stores;

-- Grant SELECT to authenticated users
GRANT SELECT ON stores_safe TO authenticated;

-- Add documentation comment
COMMENT ON VIEW stores_safe IS 'Safe view of stores table excluding sensitive tokens. Uses security_barrier to bypass RLS while only exposing non-sensitive columns. Users must filter by user_id in application code.';