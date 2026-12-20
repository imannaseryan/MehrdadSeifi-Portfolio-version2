# وضعیت زنده‌ی mehrdadseif.ir — بررسی ۲۰۲۶-۱۲-۲۰

## زیرساخت فعلی
- DNS روی کلودفلر: NSهای celeste.ns.cloudflare.com و nolan.ns.cloudflare.com؛ رکوردهای A/AAAA پروکسی‌شده‌ی کلودفلر.
- ایمیل: MXهای Email Routing کلودفلر (route1–3.mx.cloudflare.net) + SPF معتبر — info@mehrdadseif.ir دریافت می‌کند.
- فروشگاه: store.mehrdadseif.ir روی Cloudflare Pages است (CNAME به mehrdadseif-store.pages.dev).
- سایت اصلی: خروجی استاتیک Next.js پشت پروکسی کلودفلر (Server: cloudflare، CF-RAY فعال)؛ http به https ریدایرکت می‌شود؛ www همان محتوا را با canonical دامنه‌ی اصلی می‌دهد (ریدایرکت www→apex ندارد — پیشنهاد اصلاح در پک).
- گوگل: رکورد google-site-verification در TXT هست (سایت در Search Console ثبت شده).

## سئوی فعلی (نقطه‌ی شروع)
- عنوان و توضیح غنی، OG کامل (۱۱ تگ) + Twitter Card، canonical، JSON-LD از نوع Person + Organization + WebSite (+ ProfilePage).
- robots.txt سالم با خط Sitemap؛ sitemap.xml با ۱۱ URL و hreflang (en/fa/x-default) و lastmod.
- صفحات زنده: خانه EN + /fa، مقالات /articles + /articles/fa، چهار مقاله: banks-becoming-wallets (EN+FA)، x402-agent-economy (EN+FA)، medusa-nextjs-ecommerce (EN+FA، حدود ۱۹۰۰ کلمه، Article+Breadcrumb)، admin-key-web3-security (فقط EN).
- خلأها: /faq نیست (۴۰۴)، صفحه‌ی محصول جدا نیست، «دریافت خدمت» نیست، llms.txt نیست (۴۰۴)، مقاله‌ها بلوک FAQ و CTA ندارند، hreflang در HTML صفحات نیست (فقط در سایت‌مپ)، www ریدایرکت نمی‌شود.

## نتیجه برای پک
پک روی همین ستاپ سوار می‌شود: پروژه‌ی Pages فعلی/جدید برای سایت + Worker روی مسیر mehrdadseif.ir/api/* برای فرم و پنل + ساب‌دامین response.mehrdadseif.ir برای پاسخگو + دو دیتابیس D1. هیچ بخشی از ستاپ فعلی (ایمیل، فروشگاه، DNS) تغییر نمی‌کند.
