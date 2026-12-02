-- Only a salted hash and admission time; never stores visitor inputs or outputs.
CREATE TABLE IF NOT EXISTS portfolio_role_fit_admissions (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  client_hash text NOT NULL CHECK (client_hash ~ '^[a-f0-9]{64}$'),
  created_at timestamptz NOT NULL DEFAULT clock_timestamp()
);
CREATE INDEX IF NOT EXISTS portfolio_role_fit_admissions_created_idx
  ON portfolio_role_fit_admissions (created_at);

-- Small runtime kill switch. Upgrading the schema does not turn on paid calls.
CREATE TABLE IF NOT EXISTS portfolio_role_fit_control (
  singleton boolean PRIMARY KEY DEFAULT TRUE CHECK (singleton),
  enabled boolean NOT NULL DEFAULT FALSE
);
INSERT INTO portfolio_role_fit_control (singleton, enabled)
VALUES (TRUE, FALSE) ON CONFLICT (singleton) DO NOTHING;
