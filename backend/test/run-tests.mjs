// تست‌های محلی دو ورکر — بدون هیچ وابستگی خارجی
// اجرا: node test/run-tests.mjs
import { createHash } from 'node:crypto';
import { MockD1 } from './d1-mock.mjs';

const srWorker = (await import('../service-request/worker.js')).default;
const rmWorker = (await import('../response-mehrdad/worker.js')).default;

const sha256 = s => createHash('sha256').update(s).digest('hex');
const ADMIN_PW = 'test-admin-pass';
const ctx = { waitUntil(p) { Promise.resolve(p).catch(() => {}); } };

let passed = 0;
let failed = 0;
const failures = [];
function check(name, cond, extra = '') {
  if (cond) { passed++; console.log(`  ✓ ${name}`); }
  else { failed++; failures.push(name); console.log(`  ✗ ${name} ${extra}`); }
}

async function call(worker, env, method, path, { body, headers = {}, ip = '1.2.3.4' } = {}) {
  const init = { method, headers: { 'CF-Connecting-IP': ip, Origin: 'https://mehrdadseif.ir', ...headers } };
  if (body !== undefined) {
    init.body = JSON.stringify(body);
    init.headers['Content-Type'] = 'application/json';
  }
  const res = await worker.fetch(new Request('https://mehrdadseif.ir' + path, init), env, ctx);
  const text = await res.text();
  let data = null;
  try { data = JSON.parse(text); } catch { /* HTML/JS */ }
  return { status: res.status, data, text, headers: res.headers };
}

const validBody = {
  name: 'سارا محمدی',
  contact: 'sara@example.com',
  serviceType: 'web-development',
  description: 'برای فروشگاهم یک وب‌سایت فروشگاهی مدرن می‌خواهم با پنل مدیریت پارسی.',
  budget: '50m-150m',
  timeline: '1-month',
  website: '',
};

// ---------- ورکر ثبت درخواست ----------
console.log('\n[service-request]');
const srEnv = { DB: new MockD1(), ADMIN_PASSWORD_HASH: sha256(ADMIN_PW), IP_SALT: 'test-salt' };

{
  const r = await call(srWorker, srEnv, 'GET', '/api/health');
  check('health پاسخ 200 می‌دهد', r.status === 200 && r.data?.ok === true);
}
let firstCode = null;
{
  const r = await call(srWorker, srEnv, 'POST', '/api/service-requests', { body: validBody });
  firstCode = r.data?.code;
  check('ثبت درخواست معتبر → 201 و کد MS-XXXXXX', r.status === 201 && r.data?.ok === true && /^MS-[A-Z0-9]{6}$/.test(firstCode || ''), JSON.stringify(r.data));
  check('درخواست در D1 ذخیره شد', srEnv.DB.tables.service_requests.length === 1 && srEnv.DB.tables.service_requests[0].code === firstCode);
  check('وضعیت اولیه new است', srEnv.DB.tables.service_requests[0].status === 'new');
}
{
  const before = srEnv.DB.tables.service_requests.length;
  const r = await call(srWorker, srEnv, 'POST', '/api/service-requests', { body: { ...validBody, website: 'http://spam.example' }, ip: '9.9.9.9' });
  check('honeypot: پاسخ موفق ظاهری بدون ذخیره', r.status === 201 && r.data?.ok === true && srEnv.DB.tables.service_requests.length === before);
}
{
  const r = await call(srWorker, srEnv, 'POST', '/api/service-requests', { body: { name: 'x', contact: 'not-a-contact', serviceType: 'nope', description: 'short' }, ip: '8.8.8.8' });
  check('اعتبارسنجی: ورودی نامعتبر → 400 با خطاهای فیلدی', r.status === 400 && r.data?.ok === false
    && !!r.data.errors?.name && !!r.data.errors?.contact && !!r.data.errors?.serviceType && !!r.data.errors?.description, JSON.stringify(r.data));
}
{
  const r1 = await call(srWorker, srEnv, 'POST', '/api/service-requests', { body: { ...validBody, contact: '@sara_dev' }, ip: '7.7.7.7' });
  const r2 = await call(srWorker, srEnv, 'POST', '/api/service-requests', { body: { ...validBody, contact: '09123456789' }, ip: '7.7.7.8' });
  check('تماس تلگرام و تلفن پذیرفته می‌شوند', r1.status === 201 && r2.status === 201);
  const kinds = srEnv.DB.tables.service_requests.map(x => x.contact_kind);
  check('نوع تماس درست تشخیص داده شد', kinds.includes('telegram') && kinds.includes('phone') && kinds.includes('email'));
}
{
  // محدودیت نرخ: ۵ درخواست در ساعت برای هر IP؛ ششمی باید 429 بگیرد
  let last = null;
  for (let i = 0; i < 6; i++) {
    last = await call(srWorker, srEnv, 'POST', '/api/service-requests', { body: { ...validBody, name: 'کاربر ' + i }, ip: '5.5.5.5' });
  }
  check('محدودیت نرخ: درخواست ششم → 429', last.status === 429 && last.data?.error === 'rate_limited', JSON.stringify(last.data));
}
{
  const r = await call(srWorker, srEnv, 'GET', '/api/admin/requests');
  check('ادمین بدون رمز → 401', r.status === 401);
  const r2 = await call(srWorker, srEnv, 'GET', '/api/admin/requests', { headers: { 'x-admin-password': 'wrong' } });
  check('ادمین با رمز غلط → 401', r2.status === 401);
}
let firstId = null;
{
  const r = await call(srWorker, srEnv, 'GET', '/api/admin/requests', { headers: { 'x-admin-password': ADMIN_PW } });
  check('ادمین با رمز درست → لیست درخواست‌ها', r.status === 200 && r.data?.ok === true && r.data.total >= 3 && Array.isArray(r.data.requests));
  firstId = r.data.requests.find(x => x.code === firstCode)?.id;
  check('درخواست اول در لیست هست', !!firstId);
  const rs = await call(srWorker, srEnv, 'GET', '/api/admin/requests?status=new&q=' + encodeURIComponent('سارا'), { headers: { 'x-admin-password': ADMIN_PW } });
  check('فیلتر وضعیت + جست‌وجو کار می‌کند', rs.status === 200 && rs.data.requests.length >= 1 && rs.data.requests.every(x => x.status === 'new'));
}
{
  const r = await call(srWorker, srEnv, 'PATCH', '/api/admin/requests/' + firstId, { body: { status: 'in-progress' }, headers: { 'x-admin-password': ADMIN_PW } });
  check('تغییر وضعیت → 200', r.status === 200 && r.data?.request?.status === 'in-progress');
  const stored = srEnv.DB.tables.service_requests.find(x => x.id === firstId);
  check('تغییر وضعیت در D1 ماندگار شد', stored?.status === 'in-progress');
  const bad = await call(srWorker, srEnv, 'PATCH', '/api/admin/requests/' + firstId, { body: { status: 'bogus' }, headers: { 'x-admin-password': ADMIN_PW } });
  check('وضعیت نامعتبر → 400', bad.status === 400);
  const nf = await call(srWorker, srEnv, 'PATCH', '/api/admin/requests/nope-id', { body: { status: 'done' }, headers: { 'x-admin-password': ADMIN_PW } });
  check('شناسه ناموجود → 404', nf.status === 404);
}
{
  const r = await call(srWorker, srEnv, 'GET', '/api/admin');
  check('صفحه ادمین /api/admin → HTML پارسی', r.status === 200 && (r.headers.get('content-type') || '').includes('text/html') && r.text.includes('dir="rtl"') && r.text.includes('پنل درخواست‌ها'));
  const pre = await call(srWorker, srEnv, 'OPTIONS', '/api/service-requests');
  check('CORS preflight → 204 با مبدأ مجاز', pre.status === 204 && pre.headers.get('access-control-allow-origin') === 'https://mehrdadseif.ir');
  const store = await call(srWorker, srEnv, 'OPTIONS', '/api/service-requests', { headers: { Origin: 'https://store.mehrdadseif.ir' } });
  check('CORS فروشگاه store.mehrdadseif.ir مجاز است', store.headers.get('access-control-allow-origin') === 'https://store.mehrdadseif.ir');
}

// ---------- ورکر ریسپانس ----------
console.log('\n[response-mehrdad]');
const rmEnv = { DB: new MockD1(), ADMIN_PASSWORD_HASH: sha256(ADMIN_PW), USE_AI: 'false' };

{
  const r = await call(rmWorker, rmEnv, 'GET', '/health');
  check('health + پایگاه دانش جاسازی‌شده لود شد', r.status === 200 && r.data?.ok === true && r.data.kb_count >= 40, JSON.stringify(r.data));
}
{
  const r = await call(rmWorker, rmEnv, 'POST', '/api/chat', { body: { message: 'قیمت نصب ریسپانس چقدر است؟', lang: 'fa' } });
  check('چت پارسیِ منطبق → پاسخ از پایگاه دانش (۲۴۹ دلار)', r.status === 200 && r.data?.matched === true && (r.data.answer.includes('۲۴۹') || r.data.answer.includes('249')), JSON.stringify(r.data));
  check('پاسخ منطبق CTA دارد', !!r.data?.cta?.url);
}
{
  const r = await call(rmWorker, rmEnv, 'POST', '/api/chat', { body: { message: 'How much is the response installation plan?', lang: 'en' } });
  check('چت انگلیسیِ منطبق → $249', r.status === 200 && r.data?.matched === true && r.data.answer.includes('$249'), JSON.stringify(r.data));
}
{
  const r = await call(rmWorker, rmEnv, 'POST', '/api/chat', { body: { message: 'قیمت بلیط هواپیما به دبی چنده؟', lang: 'fa' } });
  check('سؤال نامرتبط → fallback + CTA ثبت درخواست', r.status === 200 && r.data?.matched === false
    && r.data.answer.includes('پاسخ دقیق این سؤال را نمی‌دانم') && (r.data.cta?.url || '').includes('/service-request'), JSON.stringify(r.data));
}
{
  const r = await call(rmWorker, rmEnv, 'POST', '/api/chat', { body: { message: 'ریل‌سینک چیست؟' } });
  check('تشخیص زبان خودکار + پاسخ محصول', r.status === 200 && r.data?.matched === true && r.data.lang === 'fa' && r.data.answer.includes('کروم'), JSON.stringify(r.data));
  const bad = await call(rmWorker, rmEnv, 'POST', '/api/chat', { body: { message: '' } });
  check('پیام خالی → 400', bad.status === 400);
  check('گفت‌وگوها در chat_logs ثبت شدند', rmEnv.DB.tables.chat_logs.length >= 3);
}
{
  const r = await call(rmWorker, rmEnv, 'GET', '/widget.js');
  check('widget.js → 200 با content-type جاوااسکریپت', r.status === 200 && (r.headers.get('content-type') || '').includes('application/javascript'));
  check('ویجت به مبدأ ورکر وصل است و شیشه‌ای است', r.text.includes('/api/chat') && r.text.includes('backdrop-filter') && r.text.includes('msrw-bubble'));
}
{
  const noAuth = await call(rmWorker, rmEnv, 'POST', '/api/admin/kb', { body: { entries: [] } });
  check('به‌روزرسانی KB بدون رمز → 401', noAuth.status === 401);
  const custom = [{ id: 'test-entry', keywords: ['تست‌ویژه', 'specialtest'], q: { fa: 'تست ویژه چیست؟', en: 'What is the special test?' }, a: { fa: 'این پاسخ آزمایشی پایگاه دانش جدید است.', en: 'This is the new KB test answer.' } }];
  const ok = await call(rmWorker, rmEnv, 'POST', '/api/admin/kb', { body: { entries: custom }, headers: { 'x-admin-password': ADMIN_PW } });
  check('به‌روزرسانی KB با رمز → ذخیره در D1', ok.status === 200 && ok.data?.source === 'd1' && ok.data.count === 1);
  const chat = await call(rmWorker, rmEnv, 'POST', '/api/chat', { body: { message: 'تست ویژه چیست؟', lang: 'fa' } });
  check('چت از KB جدید D1 جواب می‌دهد', chat.data?.matched === true && chat.data.answer.includes('آزمایشی'), JSON.stringify(chat.data));
  const reset = await call(rmWorker, rmEnv, 'POST', '/api/admin/kb', { body: { reset: true }, headers: { 'x-admin-password': ADMIN_PW } });
  check('بازنشانی KB به نسخه جاسازی‌شده', reset.status === 200 && reset.data?.source === 'bundled' && reset.data.count >= 40);
}

// ---------- جمع‌بندی ----------
console.log(`\nنتیجه: ${passed} موفق، ${failed} ناموفق`);
if (failed) {
  console.log('ناموفق‌ها:', failures.join(' | '));
  process.exit(1);
}
console.log('همه تست‌ها سبز شدند ✓');
