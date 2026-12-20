-- mehrdad-service-request — D1 schema (SQLite compatible)
-- اجرا: wrangler d1 execute mehrdad-service-requests --remote --file schema.sql

CREATE TABLE IF NOT EXISTS service_requests (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  contact TEXT NOT NULL,
  contact_kind TEXT NOT NULL,
  service_type TEXT NOT NULL,
  description TEXT NOT NULL,
  budget TEXT,
  timeline TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TEXT NOT NULL,
  ip_hash TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_service_requests_status ON service_requests(status);
CREATE INDEX IF NOT EXISTS idx_service_requests_created ON service_requests(created_at);
CREATE INDEX IF NOT EXISTS idx_service_requests_ip ON service_requests(ip_hash, created_at);
