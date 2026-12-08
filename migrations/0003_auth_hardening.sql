-- FEHB authentication hardening: password reset and manageable sessions.
-- Existing session rows remain valid; session_id is populated for new sessions.
ALTER TABLE staff_sessions ADD COLUMN session_id TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS idx_staff_sessions_session_id
  ON staff_sessions(session_id);

CREATE TABLE IF NOT EXISTS password_reset_tokens (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES staff_users(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL,
  used_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_password_reset_user
  ON password_reset_tokens(user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_password_reset_expiry
  ON password_reset_tokens(expires_at);

