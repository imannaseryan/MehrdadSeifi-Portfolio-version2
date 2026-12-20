#!/usr/bin/env bash
# دیپلوی بک‌اند سایت مهرداد سیفی روی Cloudflare خودش (پلن رایگان کافی است)
# پیش‌نیاز: node و ورود به حساب Cloudflare با دستور: npx wrangler login
# اجرا از همین پوشه: ./deploy.sh
# این اسکریپت قابل اجرای دوباره است (idempotent): دیتابیس موجود دوباره ساخته نمی‌شود.
set -euo pipefail

cd "$(dirname "$0")"
WRANGLER="npx --yes wrangler"

echo "== بررسی ورود به Cloudflare =="
$WRANGLER whoami >/dev/null 2>&1 || { echo "ابتدا وارد شوید: npx wrangler login"; exit 1; }
echo "ورود تأیید شد."

# ---------- ساخت دیتابیس D1 و تزریق شناسه در wrangler.toml ----------
ensure_d1() {
  local db_name="$1" toml="$2"
  if grep -q 'database_id = "REPLACE_ME"' "$toml"; then
    echo "== ساخت/یافتن دیتابیس $db_name =="
    $WRANGLER d1 create "$db_name" >/dev/null 2>&1 || true
    local db_id
    db_id=$($WRANGLER d1 list --json | node -e "
      let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{
        const list=JSON.parse(s);
        const hit=list.find(x=>x.name==='$db_name');
        if(!hit){console.error('دیتابیس پیدا نشد');process.exit(1)}
        console.log(hit.uuid||hit.id);
      });")
    node -e "
      const fs=require('fs');
      const p='$toml';
      fs.writeFileSync(p, fs.readFileSync(p,'utf8').replace('database_id = \"REPLACE_ME\"', 'database_id = \"$db_id\"'));
    "
    echo "شناسه دیتابیس در $toml ثبت شد."
  else
    echo "دیتابیس $db_name قبلاً در $toml تنظیم شده؛ رد می‌شود."
  fi
}

ensure_d1 "mehrdad-service-requests" "service-request/wrangler.toml"
ensure_d1 "mehrdad-response" "response-mehrdad/wrangler.toml"

# ---------- اعمال اسکیما ----------
echo "== اعمال اسکیمای دیتابیس‌ها =="
$WRANGLER d1 execute mehrdad-service-requests --remote --file service-request/schema.sql
$WRANGLER d1 execute mehrdad-response --remote --file response-mehrdad/schema.sql

# ---------- جاسازی پایگاه دانش در ورکر ریسپانس ----------
echo "== جاسازی پایگاه دانش (kb-seed.json) =="
node response-mehrdad/embed-kb.mjs

# ---------- سکرت‌ها (اگر در محیط اجرا تعریف شده باشند) ----------
# مثال: ADMIN_PASSWORD_HASH=... IP_SALT=... ./deploy.sh
set_secret() {
  local dir="$1" name="$2" value="${!2:-}"
  if [ -n "$value" ]; then
    echo "تنظیم سکرت $name برای $dir"
    printf '%s' "$value" | (cd "$dir" && $WRANGLER secret put "$name" >/dev/null)
  fi
}
set_secret service-request ADMIN_PASSWORD_HASH
set_secret service-request IP_SALT
set_secret service-request TELEGRAM_BOT_TOKEN
set_secret service-request TELEGRAM_CHAT_ID
set_secret service-request RESEND_API_KEY
set_secret service-request NOTIFY_EMAIL
set_secret response-mehrdad ADMIN_PASSWORD_HASH

# ---------- دیپلوی ورکرها ----------
echo "== دیپلوی ورکر ثبت درخواست (روت mehrdadseif.ir/api/*) =="
(cd service-request && $WRANGLER deploy)

echo "== دیپلوی ورکر ریسپانس (response.mehrdadseif.ir) =="
(cd response-mehrdad && $WRANGLER deploy)

# ---------- بررسی سلامت ----------
echo "== بررسی سلامت =="
ok=0
for i in 1 2 3 4 5; do
  if curl -fsS "https://mehrdadseif.ir/api/health" >/dev/null 2>&1; then ok=1; break; fi
  echo "هنوز پاسخ نمی‌دهد؛ ۱۰ ثانیه صبر… ($i/5)"
  sleep 10
done
if [ "$ok" = "1" ]; then
  echo "✓ https://mehrdadseif.ir/api/health سالم است."
else
  echo "⚠ بررسی سلامت api ناموفق بود؛ چند دقیقه بعد دوباره چک کنید: curl https://mehrdadseif.ir/api/health"
fi
if curl -fsS "https://response.mehrdadseif.ir/health" >/dev/null 2>&1; then
  echo "✓ https://response.mehrdadseif.ir/health سالم است."
else
  echo "⚠ دامنه response.mehrdadseif.ir هنوز آماده نیست (صدور گواهی ممکن است چند دقیقه طول بکشد)."
fi

# ---------- گام‌های بعدی ----------
cat <<'EOF'

== تمام شد. نشانی‌ها ==
  ثبت درخواست:   POST https://mehrdadseif.ir/api/service-requests
  پنل ادمین:     https://mehrdadseif.ir/api/admin
  پاسخ‌گو (چت):  POST https://response.mehrdadseif.ir/api/chat
  ویجت چت:       https://response.mehrdadseif.ir/widget.js

== دو متغیر محیطی برای پروژه Pages سایت (Settings → Environment variables) ==
  NEXT_PUBLIC_SERVICE_API_URL=https://mehrdadseif.ir/api
  NEXT_PUBLIC_RESPONSE_WIDGET_URL=https://response.mehrdadseif.ir/widget.js
  بعد از افزودن، پروژه Pages را یک بار دوباره دیپلوی کنید.

== اگر سکرت‌ها را هنوز تنظیم نکرده‌اید ==
  cd service-request && npx wrangler secret put ADMIN_PASSWORD_HASH
  cd service-request && npx wrangler secret put IP_SALT
  cd response-mehrdad && npx wrangler secret put ADMIN_PASSWORD_HASH
  ساخت هش رمز ادمین:  printf 'رمز-شما' | shasum -a 256

== اعلان درخواست جدید (ساده‌ترین مسیر: تلگرام) ==
  cd service-request && npx wrangler secret put TELEGRAM_BOT_TOKEN
  cd service-request && npx wrangler secret put TELEGRAM_CHAT_ID
EOF
