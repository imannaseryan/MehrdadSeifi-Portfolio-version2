-- mehrdad-response — D1 schema (SQLite compatible)
-- اجرا: wrangler d1 execute mehrdad-response --remote --file schema.sql
-- kb_store: نسخه زنده پایگاه دانش (ادمین از /api/admin/kb به‌روزرسانی می‌کند؛
--           اگر خالی باشد، نسخه جاسازی‌شده از kb-seed.json استفاده می‌شود)
-- chat_logs: ثبت گفت‌وگوها برای بهبود پایگاه دانش

CREATE TABLE IF NOT EXISTS kb_store (
  id INTEGER PRIMARY KEY,
  json TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS chat_logs (
  id TEXT PRIMARY KEY,
  message TEXT NOT NULL,
  lang TEXT NOT NULL,
  matched INTEGER NOT NULL DEFAULT 0,
  kb_id TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_chat_logs_created ON chat_logs(created_at);
CREATE INDEX IF NOT EXISTS idx_chat_logs_matched ON chat_logs(matched, created_at);
