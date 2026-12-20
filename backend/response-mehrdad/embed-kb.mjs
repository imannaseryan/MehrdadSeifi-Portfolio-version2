// جاسازی kb-seed.json داخل worker.js (بدون مرحله بیلد در دیپلوی)
// اجرا: node embed-kb.mjs   — بعد از هر ویرایش kb-seed.json دوباره اجرا شود.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const seed = JSON.parse(readFileSync(join(here, 'kb-seed.json'), 'utf8'));
const entries = seed.entries || seed;
if (!Array.isArray(entries) || !entries.length) {
  console.error('kb-seed.json: entries خالی است');
  process.exit(1);
}
const workerPath = join(here, 'worker.js');
let src = readFileSync(workerPath, 'utf8');
const re = /\/\*__KB_START__\*\/[\s\S]*?\/\*__KB_END__\*\//;
if (!re.test(src)) {
  console.error('worker.js: نشانگر KB پیدا نشد');
  process.exit(1);
}
src = src.replace(re, '/*__KB_START__*/' + JSON.stringify(entries) + '/*__KB_END__*/');
writeFileSync(workerPath, src);
console.log(`KB جاسازی شد: ${entries.length} مدخل`);
