# بک‌اند سایت مهرداد سیفی — راهنما

دو ورکر Cloudflare (پلن رایگان کافی است) که روی حساب خود مهرداد دیپلوی می‌شوند:

| ورکر | کار | نشانی |
|---|---|---|
| `mehrdad-service-request` | ثبت درخواست خدمات + پنل ادمین پارسی | `mehrdadseif.ir/api/*` — پنل: `/api/admin` |
| `mehrdad-response` | پاسخ‌گوی پشتیبانی (فقط از پایگاه دانش) + ویجت چت | `response.mehrdadseif.ir` — ویجت: `/widget.js` |

هر دو ورکر روی `workers.dev` هم فعال می‌مانند تا قبل از بستن روت/دامنه تست شوند.

## دیپلوی

```bash
npx wrangler login     # یک بار
./deploy.sh            # ساخت D1ها، اعمال اسکیما، دیپلوی، بررسی سلامت
```

`deploy.sh` قابل اجرای دوباره است. سکرت‌ها را یا قبل از اجرا در محیط بگذارید
(`ADMIN_PASSWORD_HASH=... IP_SALT=... ./deploy.sh`) یا بعداً با `wrangler secret put` تنظیم کنید.

بعد از دیپلوی، در پروژه Pages سایت این دو متغیر را اضافه و یک بار ری‌دیپلوی کنید:

```
NEXT_PUBLIC_SERVICE_API_URL=https://mehrdadseif.ir/api
NEXT_PUBLIC_RESPONSE_WIDGET_URL=https://response.mehrdadseif.ir/widget.js
```

ویجت چت در هر صفحه‌ای با یک خط اضافه می‌شود:

```html
<script src="https://response.mehrdadseif.ir/widget.js" defer></script>
```

## متغیرها و سکرت‌ها

### ورکر ثبت درخواست (`service-request/`)

| نام | نوع | اجباری؟ | توضیح |
|---|---|---|---|
| `DB` | بایندینگ D1 | بله | دیتابیس `mehrdad-service-requests` (deploy.sh می‌سازد) |
| `ADMIN_PASSWORD_HASH` | سکرت | بله (برای پنل) | هش SHA-256 رمز ادمین، hex — ساخت: `printf 'رمز' \| shasum -a 256` |
| `IP_SALT` | سکرت | بله | رشته تصادفی برای هش IP در محدودیت نرخ |
| `RATE_LIMIT_PER_HOUR` | متغیر | خیر (پیش‌فرض ۵) | سقف درخواست هر IP در ساعت |
| `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` | سکرت | خیر | اعلان تلگرامی درخواست جدید — **ساده‌ترین مسیر اعلان** |
| `RESEND_API_KEY` + `NOTIFY_EMAIL` | سکرت | خیر | اعلان ایمیلی + ایمیل تأیید به درخواست‌دهنده |
| `RESEND_FROM` | متغیر | خیر | فرستنده ایمیل (پیش‌فرض `notify@mehrdadseif.ir`) |

> ایمیل ورودی `info@mehrdadseif.ir` همین حالا با Email Routing کلودفلر کار می‌کند.
> برای اعلان «خروجی» ساده‌ترین راه تلگرام است؛ Resend فقط اگر ایمیل تأیید به مشتری خواستید لازم می‌شود.

### ورکر ریسپانس (`response-mehrdad/`)

| نام | نوع | اجباری؟ | توضیح |
|---|---|---|---|
| `DB` | بایندینگ D1 | بله | دیتابیس `mehrdad-response` (نسخه زنده KB + لاگ گفت‌وگو) |
| `ADMIN_PASSWORD_HASH` | سکرت | بله (برای به‌روزرسانی KB) | همان هش رمز ادمین |
| `USE_AI` | متغیر | خیر (پیش‌فرض `false`) | بازنویسی پاسخ با Workers AI — فقط روی متن پایگاه دانش، هرگز واقعیت تازه نمی‌سازد |
| `AI_MODEL` | متغیر | خیر | مدل Workers AI اگر `USE_AI=true` شد (بایندینگ `[ai]` در wrangler.toml را هم فعال کنید) |

## اندپوینت‌ها

### ثبت درخواست
- `POST /api/service-requests` — بدنه: `name`، `contact` (ایمیل/تلفن/آیدی تلگرام)، `serviceType`، `description` و اختیاری `budget`، `timeline`، فیلد تله `website` (باید خالی بماند). پاسخ: `{ok:true, code:"MS-XXXXXX"}` با وضعیت ۲۰۱.
- `GET /api/admin/requests?status=&q=&limit=&offset=` — هدر `x-admin-password`.
- `PATCH /api/admin/requests/:id` — بدنه `{status: new|in-progress|done|rejected}`.
- `GET /api/admin` — پنل ادمین پارسی (Liquid Glass).
- `GET /api/health`

مقادیر مجاز: `serviceType`: ‏`web-development, ui-ux, digital-product, web3-blockchain, ai-automation, backend, response-install, consulting, other` — `budget`: ‏`lt-50m, 50m-150m, 150m-500m, gt-500m, unsure` — `timeline`: ‏`asap, 1-month, 1-3-months, flexible`.

### ریسپانس
- `POST /api/chat` — بدنه `{message, lang?}`؛ پاسخ `{ok, answer, matched, cta, links, suggestions}`. اگر پاسخ در پایگاه دانش نباشد: «پاسخ دقیق این سؤال را نمی‌دانم» + دکمه ثبت درخواست.
- `GET /widget.js` — ویجت چت شیشه‌ای پارسی/انگلیسی.
- `POST /api/admin/kb` — هدر `x-admin-password`؛ بدنه `{entries:[...]}` یا `{reset:true}` برای بازگشت به نسخه جاسازی‌شده.
- `GET /api/admin/kb` — منبع و تعداد مدخل‌های KB.
- `GET /health`

## پایگاه دانش

منبع اصلی `response-mehrdad/kb-seed.json` است (۴۳ مدخل پارسی/انگلیسی: خدمات، محصولات، پلن‌های ریسپانس، فرایند، تماس).
بعد از هر ویرایش:

```bash
node response-mehrdad/embed-kb.mjs   # جاسازی در worker.js
(cd response-mehrdad && npx wrangler deploy)
```

یا بدون دیپلوی، نسخه تازه را مستقیم به D1 بفرستید: `POST /api/admin/kb` با هدر رمز ادمین.
پاسخ‌گو همیشه اول نسخه D1 را می‌خواند و اگر خالی بود سراغ نسخه جاسازی‌شده می‌رود.

## توسعه و تست محلی

```bash
node test/run-tests.mjs              # ۳۵ تست، بدون وابستگی خارجی
cd service-request && npx wrangler dev   # اجرای محلی با .dev.vars
```

تست‌ها با ماک D1 داخلی (`test/d1-mock.mjs`) هر دو ورکر را واقعی صدا می‌زنند:
ثبت درخواست، تله عسل، اعتبارسنجی، محدودیت نرخ، احراز ادمین، تغییر وضعیت،
چت منطبق/نامرتبط، ویجت و به‌روزرسانی پایگاه دانش.
