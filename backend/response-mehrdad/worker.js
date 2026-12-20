// mehrdad-response — Cloudflare Worker (plain JS, no build step)
// پاسخ‌گوی پشتیبانی سایت مهرداد سیفی؛ فقط از پایگاه دانش جواب می‌دهد.
// POST /api/chat        {message, lang} → {answer, matched, cta, links, suggestions}
// GET  /widget.js       ویجت چت Liquid Glass (پارسی، راست‌چین)
// POST /api/admin/kb    جایگزینی پایگاه دانش (ادمین، با رمز)
// GET  /api/admin/kb    وضعیت پایگاه دانش (ادمین)
// GET  /health          سلامت سرویس
//
// پایگاه دانش: kb-seed.json منبع اصلی است و با embed-kb.mjs داخل همین فایل
// جاسازی می‌شود؛ اگر ادمین از /api/admin/kb نسخه جدید بفرستد، نسخه D1 مقدم است.

const BUNDLED_KB = /*__KB_START__*/[{"a":{"en":"Mehrdad Seifi is a Senior Blockchain & Full-Stack Engineer working on Web3 products, e-commerce platforms, a decentralized exchange, and AI/automation tools.","fa":"مهرداد سیفی مهندس ارشد بلاک‌چین و فول‌استک (Senior Blockchain & Full-Stack Engineer) است و روی محصولات وب۳، فروشگاه‌های اینترنتی، صرافی غیرمتمرکز و ابزارهای هوش مصنوعی کار می‌کند."},"id":"who-is-mehrdad","keywords":["مهرداد","سیفی","mehrdad","seifi","معرفی","کیست","who","درباره","about"],"q":{"en":"Who is Mehrdad Seifi?","fa":"مهرداد سیفی کیست؟"}},{"a":{"en":"Core services: Web Development, UI/UX Design, Digital Products, Web3 & Blockchain development, AI & Automation, Backend development, installation of the «response» support system, and technical Consulting. You can request any of them from the service-request page.","fa":"خدمات اصلی: توسعه وب، طراحی UI/UX، محصولات دیجیتال، توسعه وب۳ و بلاک‌چین، هوش مصنوعی و اتوماسیون، توسعه بک‌اند، نصب و راه‌اندازی سامانه پاسخ‌گوی «ریسپانس» و مشاوره فنی. برای هر کدام می‌توانید از صفحه ثبت درخواست، درخواست بفرستید."},"cta":{"label":{"en":"Request a service","fa":"ثبت درخواست خدمات"},"url":"/service-request"},"id":"services-overview","keywords":["خدمات","سرویس","services","service","چه خدماتی","ارائه"],"q":{"en":"What services do you offer?","fa":"چه خدماتی ارائه می‌دهید؟"}},{"a":{"en":"Yes. Website and e-commerce development is a core service; an example is Jahane Emrooz, a Medusa-based store whose source code is also sold. Describe your project in the request form to get an exact proposal.","fa":"بله. توسعه وب‌سایت و فروشگاه اینترنتی از خدمات اصلی است؛ نمونه‌اش «جهان امروز» است، فروشگاهی بر پایه مدوسا (Medusa) که سورسش هم فروخته می‌شود. جزئیات پروژه‌تان را در فرم درخواست بنویسید تا پیشنهاد دقیق بگیرید."},"cta":{"label":{"en":"Request web development","fa":"ثبت درخواست توسعه وب"},"url":"/service-request"},"id":"web-development","keywords":["توسعه وب","وب‌سایت","سایت","website","web development","فروشگاه اینترنتی","ecommerce","e-commerce"],"q":{"en":"Do you build websites and online stores?","fa":"توسعه وب‌سایت و فروشگاه اینترنتی انجام می‌دهید؟"}},{"a":{"en":"Yes, UI/UX design for websites, stores, and digital products is available. Choose «UI/UX» as the service type in the request form to get started.","fa":"بله، طراحی رابط کاربری و تجربه کاربری (UI/UX) برای وب‌سایت، فروشگاه و محصولات دیجیتال انجام می‌شود. برای شروع، در فرم درخواست نوع خدمت را «UI/UX» انتخاب کنید."},"cta":{"label":{"en":"Request UI/UX","fa":"ثبت درخواست UI/UX"},"url":"/service-request"},"id":"ui-ux","keywords":["ui","ux","طراحی رابط","تجربه کاربری","دیزاین","design","رابط کاربری"],"q":{"en":"Do you offer UI/UX design?","fa":"خدمات طراحی UI/UX دارید؟"}},{"a":{"en":"Yes. The Jahane Emrooz store source is sold at store.mehrdadseif.ir for 14.9M–199M Toman, and the «response» support-system source is available for $149 on BlockBazar.","fa":"بله. سورس فروشگاه «جهان امروز» در فروشگاه مهرداد سیفی (store.mehrdadseif.ir) با قیمت ۱۴٫۹ تا ۱۹۹ میلیون تومان فروخته می‌شود و سورس سامانه پاسخ‌گوی «ریسپانس» هم ۱۴۹ دلار در بلاک‌بازار عرضه شده است."},"id":"digital-products","keywords":["محصول دیجیتال","digital product","محصولات دیجیتال","سورس","source code"],"links":[{"label":"store.mehrdadseif.ir","url":"https://store.mehrdadseif.ir"}],"q":{"en":"Do you sell ready digital products?","fa":"محصول دیجیتال آماده برای فروش دارید؟"}},{"a":{"en":"Yes, Web3 and blockchain are Mehrdad Seifi's core expertise — from smart contracts and tokens (such as the KRNT token on BEP-20) to the Sarraff decentralized exchange (sarraff.in). Submit a request for your project.","fa":"بله، وب۳ و بلاک‌چین تخصص اصلی مهرداد سیفی است؛ از قرارداد هوشمند و توکن (مثل توکن KRNT روی شبکه BEP-20) تا صرافی غیرمتمرکز «صراف» (sarraff.in). برای پروژه‌تان درخواست ثبت کنید."},"cta":{"label":{"en":"Request Web3 work","fa":"ثبت درخواست وب۳"},"url":"/service-request"},"id":"web3-blockchain","keywords":["وب۳","web3","بلاک‌چین","blockchain","قرارداد هوشمند","smart contract","توکن","token","dapp"],"q":{"en":"Do you do Web3 and blockchain development?","fa":"توسعه وب۳ و بلاک‌چین انجام می‌دهید؟"}},{"a":{"en":"Yes. AI & Automation is a specialty area, and the «response» system is a practical example: automatic customer answers grounded in your own knowledge base, on your website and messaging channels.","fa":"بله. هوش مصنوعی و اتوماسیون از حوزه‌های تخصصی است و سامانه پاسخ‌گوی «ریسپانس» نمونه عملی آن است: پاسخ‌گویی خودکار به مشتری بر پایه پایگاه دانش خودتان، روی وب‌سایت و پیام‌رسان‌ها."},"cta":{"label":{"en":"Request AI work","fa":"ثبت درخواست هوش مصنوعی"},"url":"/service-request"},"id":"ai-automation","keywords":["هوش مصنوعی","ai","اتوماسیون","automation","چت‌بات","chatbot","پاسخ‌گو"],"q":{"en":"Do you offer AI and automation services?","fa":"خدمات هوش مصنوعی و اتوماسیون دارید؟"}},{"a":{"en":"Yes, backend and API development (including on Cloudflare Workers and D1) is offered. Describe your needs in the request form for an exact technical proposal and price.","fa":"بله، توسعه بک‌اند و API (از جمله روی Cloudflare Workers و D1) از خدمات است. نیازتان را در فرم درخواست شرح دهید تا پیشنهاد فنی و هزینه دقیق اعلام شود."},"cta":{"label":{"en":"Request backend work","fa":"ثبت درخواست بک‌اند"},"url":"/service-request"},"id":"backend","keywords":["بک‌اند","backend","api","سرور","server","دیتابیس","database"],"q":{"en":"Do you do backend and API development?","fa":"توسعه بک‌اند و API انجام می‌دهید؟"}},{"a":{"en":"Yes, technical consulting is available for Web3, full-stack, AI, and backend architecture. Write your topic in the request form.","fa":"بله، مشاوره فنی در حوزه وب۳، فول‌استک، هوش مصنوعی و معماری بک‌اند ارائه می‌شود. موضوع مشاوره را در فرم درخواست بنویسید."},"cta":{"label":{"en":"Request consulting","fa":"ثبت درخواست مشاوره"},"url":"/service-request"},"id":"consulting","keywords":["مشاوره","consulting","consultation","راهنمایی فنی"],"q":{"en":"Do you offer technical consulting?","fa":"مشاوره فنی هم می‌دهید؟"}},{"a":{"en":"Each project's price depends on scope, features, and timeline, and an exact proposal is given after reviewing your request. Two items have fixed prices: «response» installation $249, and installation + 1 year of support $399; the Jahane Emrooz source is 14.9M–199M Toman.","fa":"قیمت هر پروژه بر اساس دامنه کار، امکانات و زمان‌بندی تعیین می‌شود و بعد از بررسی درخواست، پیشنهاد دقیق اعلام می‌شود. دو مورد قیمت ثابت دارند: نصب «ریسپانس» ۲۴۹ دلار و نصب + یک سال پشتیبانی ۳۹۹ دلار؛ سورس «جهان امروز» هم ۱۴٫۹ تا ۱۹۹ میلیون تومان است."},"cta":{"label":{"en":"Get a quote","fa":"دریافت پیشنهاد قیمت"},"url":"/service-request"},"id":"pricing-how","keywords":["قیمت","هزینه","price","cost","تعرفه","چقدر","pricing"],"q":{"en":"How is service pricing determined?","fa":"قیمت خدمات چطور تعیین می‌شود؟"}},{"a":{"en":"The process: 1) you submit a request on the service-request page and get a tracking code; 2) the request is reviewed and a proposal (scope, timeline, price) is shared; 3) after your approval, development starts; 4) delivery and support follow the agreement.","fa":"مراحل همکاری: ۱) درخواست را در صفحه ثبت درخواست می‌فرستید و کد پیگیری می‌گیرید؛ ۲) درخواست بررسی و پیشنهاد (دامنه، زمان، هزینه) اعلام می‌شود؛ ۳) بعد از تأیید شما، توسعه شروع می‌شود؛ ۴) تحویل و پشتیبانی طبق توافق انجام می‌شود."},"cta":{"label":{"en":"Start now","fa":"شروع همکاری"},"url":"/service-request"},"id":"process","keywords":["فرایند","مراحل","process","چطور شروع","نحوه همکاری","روند"],"q":{"en":"What is the working process?","fa":"فرایند همکاری چطور است؟"}},{"a":{"en":"Delivery time depends on the project's scope and is stated exactly in the formal proposal before work starts. You can also pick your preferred timeline in the request form.","fa":"زمان تحویل به دامنه پروژه بستگی دارد و در پیشنهاد رسمی، قبل از شروع کار، دقیق اعلام می‌شود. در فرم درخواست می‌توانید بازه زمانی مدنظرتان را هم انتخاب کنید."},"id":"timeline-how","keywords":["زمان","مدت","timeline","چقدر طول","deadline","تحویل کی"],"q":{"en":"How long does a project take?","fa":"پروژه چقدر طول می‌کشد؟"}},{"a":{"en":"Simply fill in your name, contact, service type, and project description on the service-request page. You immediately receive a tracking code (like MS-ABC123) and your request is registered for review.","fa":"کافی است در صفحه «ثبت درخواست» نام، راه تماس، نوع خدمت و توضیح پروژه را وارد کنید. بلافاصله یک کد پیگیری (مثل MS-ABC123) می‌گیرید و درخواستتان برای بررسی ثبت می‌شود."},"cta":{"label":{"en":"Submit a request","fa":"ثبت درخواست"},"url":"/service-request"},"id":"start-project","keywords":["شروع پروژه","ثبت درخواست","سفارش","order","start","درخواست خدمات"],"q":{"en":"How do I start my project?","fa":"چطور پروژه‌ام را شروع کنم؟"}},{"a":{"en":"After submitting a request, a unique code in the MS-XXXXXX format is issued. Keep it; you can ask about your request's status by email or Telegram using that code and your registered contact.","fa":"بعد از ثبت درخواست، یک کد یکتا با قالب MS-XXXXXX صادر می‌شود. این کد را نگه دارید؛ برای پیگیری وضعیت درخواستتان با آن کد و راه تماس ثبت‌شده می‌توانید از طریق ایمیل یا تلگرام سؤال کنید."},"id":"tracking-code","keywords":["کد پیگیری","پیگیری","tracking","ms-","وضعیت درخواست"],"q":{"en":"What is the request tracking code?","fa":"کد پیگیری درخواست چیست؟"}},{"a":{"en":"Contact options: email info@mehrdadseif.ir and Telegram @Mehrdadseifii. For project requests, the fastest route is this site's service-request form.","fa":"راه‌های تماس: ایمیل info@mehrdadseif.ir و تلگرام @Mehrdadseifii. برای درخواست پروژه، سریع‌ترین راه فرم «ثبت درخواست» همین سایت است."},"id":"contact","keywords":["تماس","contact","ارتباط","راه تماس"],"links":[{"label":"info@mehrdadseif.ir","url":"mailto:info@mehrdadseif.ir"},{"label":"@Mehrdadseifii","url":"https://t.me/Mehrdadseifii"}],"q":{"en":"How can I contact Mehrdad Seifi?","fa":"چطور با مهرداد سیفی تماس بگیرم؟"}},{"a":{"en":"Mehrdad Seifi's Telegram handle is @Mehrdadseifii.","fa":"آیدی تلگرام مهرداد سیفی: @Mehrdadseifii"},"id":"telegram-contact","keywords":["تلگرام","telegram","آیدی","mehrdadseifii"],"links":[{"label":"@Mehrdadseifii","url":"https://t.me/Mehrdadseifii"}],"q":{"en":"What is the Telegram handle?","fa":"آیدی تلگرام چیست؟"}},{"a":{"en":"Contact email: info@mehrdadseif.ir","fa":"ایمیل تماس: info@mehrdadseif.ir"},"id":"email-contact","keywords":["ایمیل","email","info@mehrdadseif.ir","پست الکترونیکی"],"links":[{"label":"info@mehrdadseif.ir","url":"mailto:info@mehrdadseif.ir"}],"q":{"en":"What is the contact email?","fa":"ایمیل تماس چیست؟"}},{"a":{"en":"«response» is a support-answering system that replies to customers only from your own knowledge base; it works on your website (chat widget) and channels such as Telegram, and hands questions it cannot answer to your team. Live demo: response.krntcoin.workers.dev","fa":"«ریسپانس» یک سامانه پاسخ‌گوی پشتیبانی است که فقط بر پایه پایگاه دانش خودتان به مشتری جواب می‌دهد؛ روی وب‌سایت (ویجت چت) و کانال‌هایی مثل تلگرام کار می‌کند و وقتی پاسخ را نداند، سؤال را به تیم شما می‌رساند. دموی زنده: response.krntcoin.workers.dev"},"id":"response-what","keywords":["ریسپانس","response","پاسخ‌گوی هوشمند","سامانه پاسخ‌گو","پشتیبانی خودکار"],"links":[{"label":"دموی ریسپانس","url":"https://response.krntcoin.workers.dev"}],"q":{"en":"What is the «response» system?","fa":"سامانه «ریسپانس» چیست؟"}},{"a":{"en":"Plan B of «response» is full installation and setup on your infrastructure: $249. To order, choose «response installation» as the service type in the request form.","fa":"پلن B «ریسپانس» یعنی نصب و راه‌اندازی کامل سامانه روی زیرساخت شما: ۲۴۹ دلار. برای سفارش، در فرم درخواست نوع خدمت «نصب ریسپانس» را انتخاب کنید."},"cta":{"label":{"en":"Order response installation","fa":"سفارش نصب ریسپانس"},"url":"/service-request"},"id":"response-plan-b","keywords":["نصب ریسپانس","پلن نصب","249","۲۴۹","install","راه‌اندازی ریسپانس"],"q":{"en":"How much is the response installation plan?","fa":"پلن نصب ریسپانس چقدر است؟"}},{"a":{"en":"Plan C of «response»: full installation and setup plus one year of support, $399. To order, choose «response installation» in the request form and mention the support plan in the description.","fa":"پلن C «ریسپانس»: نصب و راه‌اندازی کامل + یک سال پشتیبانی، ۳۹۹ دلار. برای سفارش، در فرم درخواست نوع خدمت «نصب ریسپانس» را انتخاب کنید و در توضیح بنویسید پلن پشتیبانی می‌خواهید."},"cta":{"label":{"en":"Order the support plan","fa":"سفارش پلن پشتیبانی"},"url":"/service-request"},"id":"response-plan-c","keywords":["پشتیبانی ریسپانس","399","۳۹۹","یک سال پشتیبانی","پلن پشتیبانی","support plan"],"q":{"en":"What is the response install + support plan?","fa":"پلن نصب + پشتیبانی ریسپانس چیست؟"}},{"a":{"en":"The «response» source code is sold for $149 on BlockBazar (blockbazar.com). If you also want installation, the install plan ($249) and install + 1 year support ($399) can be ordered from this site.","fa":"سورس «ریسپانس» به قیمت ۱۴۹ دلار در بلاک‌بازار (blockbazar.com) فروخته می‌شود. اگر نصب و راه‌اندازی را هم می‌خواهید، پلن‌های نصب (۲۴۹ دلار) و نصب + یک سال پشتیبانی (۳۹۹ دلار) از همین سایت قابل سفارش است."},"id":"response-source","keywords":["سورس ریسپانس","149","۱۴۹","خرید سورس","بلاک‌بازار","blockbazar"],"links":[{"label":"blockbazar.com","url":"https://blockbazar.com"}],"q":{"en":"Where can I buy the response source code?","fa":"سورس ریسپانس را از کجا بخرم؟"}},{"a":{"en":"The live «response» demo is at response.krntcoin.workers.dev; you can chat with the assistant there.","fa":"دموی زنده «ریسپانس» در response.krntcoin.workers.dev در دسترس است؛ می‌توانید همان‌جا با پاسخ‌گو گفت‌وگو کنید."},"id":"response-demo","keywords":["دمو","demo","تست ریسپانس","نمایش"],"links":[{"label":"response.krntcoin.workers.dev","url":"https://response.krntcoin.workers.dev"}],"q":{"en":"Where can I see the response demo?","fa":"دموی ریسپانس را کجا ببینم؟"}},{"a":{"en":"«response» is installed on your own infrastructure (Cloudflare Workers and D1, even on the free tier). The installation plan covers setup, knowledge-base connection, and channel configuration; your data stays on your own account.","fa":"«ریسپانس» روی زیرساخت خودتان نصب می‌شود (Cloudflare Workers و D1، حتی با پلن رایگان). در پلن نصب، راه‌اندازی، اتصال پایگاه دانش و تنظیم کانال‌ها انجام و تحویل داده می‌شود؛ داده‌ها روی حساب خودتان می‌ماند."},"cta":{"label":{"en":"Order installation","fa":"سفارش نصب"},"url":"/service-request"},"id":"response-install-how","keywords":["نصب چطور","نحوه نصب","راه‌اندازی","setup","روی سرور من","cloudflare"],"q":{"en":"How is response installed?","fa":"نصب ریسپانس چطور انجام می‌شود؟"}},{"a":{"en":"«response» works on websites via a chat widget and can connect to messaging channels such as Telegram, Bale, WhatsApp, Instagram, Messenger, and webhooks.","fa":"«ریسپانس» روی وب‌سایت با ویجت چت کار می‌کند و به کانال‌های پیام‌رسان مثل تلگرام، بله، واتساپ، اینستاگرام و مسنجر و همچنین وب‌هوک قابل اتصال است."},"id":"response-channels","keywords":["کانال","channels","واتساپ","whatsapp","اینستاگرام","instagram","ویجت","widget"],"q":{"en":"Which channels does response work on?","fa":"ریسپانس روی چه کانال‌هایی کار می‌کند؟"}},{"a":{"en":"«response» answers only from your own knowledge base and does not make things up; if an answer is not in the knowledge base, the question is handed to your team for an exact reply.","fa":"«ریسپانس» فقط از پایگاه دانش خودتان جواب می‌دهد و چیزی از خودش نمی‌سازد؛ اگر پاسخ سؤالی در پایگاه دانش نباشد، آن را به تیم شما ارجاع می‌دهد تا دقیق جواب داده شود."},"id":"response-grounded","keywords":["پایگاه دانش","knowledge base","اشتباه جواب","دقیق","grounded","هوش مصنوعی جواب"],"q":{"en":"Can response give wrong answers?","fa":"آیا ریسپانس ممکن است جواب اشتباه بدهد؟"}},{"a":{"en":"Jahane Emrooz is a Medusa-based e-commerce store whose source code is sold at store.mehrdadseif.ir.","fa":"«جهان امروز» یک فروشگاه اینترنتی بر پایه مدوسا (Medusa) است که سورس آن در فروشگاه مهرداد سیفی (store.mehrdadseif.ir) فروخته می‌شود."},"id":"jahane-emrooz","keywords":["جهان امروز","jahane emrooz","jahane","مدوسا","medusa","فروشگاه"],"links":[{"label":"store.mehrdadseif.ir","url":"https://store.mehrdadseif.ir"}],"q":{"en":"What is Jahane Emrooz?","fa":"«جهان امروز» چیست؟"}},{"a":{"en":"The Jahane Emrooz store source ranges from 14.9M to 199M Toman depending on the plan, at store.mehrdadseif.ir.","fa":"سورس فروشگاه «جهان امروز» بسته به پلن، از ۱۴٫۹ میلیون تا ۱۹۹ میلیون تومان در store.mehrdadseif.ir عرضه می‌شود."},"id":"jahane-emrooz-price","keywords":["قیمت جهان امروز","14.9","۱۴٫۹","199","۱۹۹","تومان","قیمت سورس فروشگاه"],"links":[{"label":"store.mehrdadseif.ir","url":"https://store.mehrdadseif.ir"}],"q":{"en":"How much is the Jahane Emrooz source?","fa":"قیمت سورس جهان امروز چقدر است؟"}},{"a":{"en":"Sarraff is a decentralized exchange (DEX) for swapping cryptocurrencies, available at sarraff.in, and is one of Mehrdad Seifi's portfolio products.","fa":"«صراف» (Sarraff) یک صرافی غیرمتمرکز (DEX) برای تبدیل ارزهای دیجیتال است که در sarraff.in در دسترس است و از محصولات سبد مهرداد سیفی است."},"id":"sarraff","keywords":["صراف","sarraff","صرافی غیرمتمرکز","dex","سواپ","swap"],"links":[{"label":"sarraff.in","url":"https://sarraff.in"}],"q":{"en":"What is Sarraff?","fa":"صراف (Sarraff) چیست؟"}},{"a":{"en":"KARNET is a venture studio and Web3 ecosystem presented at krnt.in, with Mehrdad Seifi involved in its technical development.","fa":"کارنت (KARNET) یک استودیوی سرمایه‌گذاری و اکوسیستم وب۳ است که در krnt.in معرفی شده و مهرداد سیفی در توسعه فنی آن نقش دارد."},"id":"krnt","keywords":["کارنت","krnt","karnet"],"links":[{"label":"krnt.in","url":"https://krnt.in"}],"q":{"en":"What is KARNET (KRNT)?","fa":"کارنت (KRNT) چیست؟"}},{"a":{"en":"The KRNT token is a BEP-20 token. Official, up-to-date token information (including the contract address) is published at krnt.in; always use only that official source.","fa":"توکن KRNT یک توکن BEP-20 است. اطلاعات رسمی و به‌روز توکن (از جمله آدرس قرارداد) در krnt.in منتشر می‌شود؛ همیشه فقط از همان منبع رسمی استفاده کنید."},"id":"krnt-token","keywords":["توکن کارنت","krnt token","bep-20","bep20","قرارداد توکن","contract"],"links":[{"label":"krnt.in","url":"https://krnt.in"}],"q":{"en":"Which network is the KRNT token on?","fa":"توکن KRNT روی چه شبکه‌ای است؟"}},{"a":{"en":"RailSync is a Chrome browser extension presented at railsync.ir, one of Mehrdad Seifi's products.","fa":"ریل‌سینک (RailSync) یک افزونه مرورگر کروم است که در railsync.ir معرفی شده و از محصولات مهرداد سیفی است."},"id":"railsync","keywords":["ریل‌سینک","ریلسینک","railsync","افزونه کروم","chrome extension","اکستنشن"],"links":[{"label":"railsync.ir","url":"https://railsync.ir"}],"q":{"en":"What is RailSync?","fa":"ریل‌سینک (RailSync) چیست؟"}},{"a":{"en":"Electroniro is one of the websites in Mehrdad Seifi's portfolio. If you want a similar project, reach out via the request form.","fa":"الکترونیرو (Electroniro) یکی از وب‌سایت‌های سبد کاری مهرداد سیفی است. اگر پروژه مشابهی می‌خواهید، از فرم درخواست با ما در تماس باشید."},"id":"electroniro","keywords":["الکترونیرو","electroniro"],"q":{"en":"What is Electroniro?","fa":"الکترونیرو (Electroniro) چیست؟"}},{"a":{"en":"Akahareb is one of the websites in Mehrdad Seifi's portfolio. If you want a similar project, reach out via the request form.","fa":"آکاحارب (Akahareb) یکی از وب‌سایت‌های سبد کاری مهرداد سیفی است. اگر پروژه مشابهی می‌خواهید، از فرم درخواست با ما در تماس باشید."},"id":"akahareb","keywords":["آکاحارب","akahareb"],"q":{"en":"What is Akahareb?","fa":"آکاحارب (Akahareb) چیست؟"}},{"a":{"en":"Akatizz is one of the websites in Mehrdad Seifi's portfolio. If you want a similar project, reach out via the request form.","fa":"آکاتیز (Akatizz) یکی از وب‌سایت‌های سبد کاری مهرداد سیفی است. اگر پروژه مشابهی می‌خواهید، از فرم درخواست با ما در تماس باشید."},"id":"akatizz","keywords":["آکاتیز","akatizz"],"q":{"en":"What is Akatizz?","fa":"آکاتیز (Akatizz) چیست؟"}},{"a":{"en":"Amin Auto is one of the websites in Mehrdad Seifi's portfolio. If you want a similar project, reach out via the request form.","fa":"امین اتو (Amin Auto) یکی از وب‌سایت‌های سبد کاری مهرداد سیفی است. اگر پروژه مشابهی می‌خواهید، از فرم درخواست با ما در تماس باشید."},"id":"amin-auto","keywords":["امین اتو","amin auto","امین"],"q":{"en":"What is Amin Auto?","fa":"امین اتو (Amin Auto) چیست؟"}},{"a":{"en":"Omid Damghani is one of the websites in Mehrdad Seifi's portfolio. If you want a similar project, reach out via the request form.","fa":"امید دامغانی یکی از وب‌سایت‌های سبد کاری مهرداد سیفی است. اگر پروژه مشابهی می‌خواهید، از فرم درخواست با ما در تماس باشید."},"id":"omid-damghani","keywords":["امید دامغانی","omid damghani","دامغانی"],"q":{"en":"What is Omid Damghani?","fa":"امید دامغانی چیست؟"}},{"a":{"en":"Portfolio products and projects: the Jahane Emrooz store (Medusa), the Sarraff DEX, the KARNET ecosystem and KRNT token, the RailSync Chrome extension, and the Electroniro, Akahareb, Akatizz, Amin Auto, and Omid Damghani websites.","fa":"سبد محصولات و پروژه‌ها: فروشگاه «جهان امروز» (مدوسا)، صرافی غیرمتمرکز «صراف»، اکوسیستم «کارنت» و توکن KRNT، افزونه کروم «ریل‌سینک» و وب‌سایت‌های الکترونیرو، آکاحارب، آکاتیز، امین اتو و امید دامغانی."},"id":"portfolio-overview","keywords":["نمونه‌کار","نمونه کار","portfolio","پروژه‌ها","محصولات","products","کارهای قبلی"],"q":{"en":"What are your portfolio products?","fa":"نمونه‌کارها و محصولات شما چیست؟"}},{"a":{"en":"Post-delivery support follows each project's agreement. For «response», Plan C includes one year of support ($399). Mention your support needs in the request form so they are included in the proposal.","fa":"پشتیبانی بعد از تحویل طبق توافق هر پروژه انجام می‌شود. برای «ریسپانس»، پلن C شامل یک سال پشتیبانی است (۳۹۹ دلار). نیاز پشتیبانی‌تان را در فرم درخواست بنویسید تا در پیشنهاد لحاظ شود."},"id":"support-after-delivery","keywords":["پشتیبانی بعد از تحویل","پشتیبانی","support","نگهداری","maintenance","بعد از تحویل"],"q":{"en":"Do you provide support after delivery?","fa":"بعد از تحویل پروژه پشتیبانی دارید؟"}},{"a":{"en":"Source-code delivery and ownership terms are defined in each project's agreement and stated clearly before work starts. If it matters to you, mention it in your request description.","fa":"تحویل سورس‌کد و شرایط مالکیت در توافق هر پروژه مشخص می‌شود و قبل از شروع کار شفاف اعلام می‌شود. اگر برایتان مهم است، در توضیح درخواست ذکر کنید."},"id":"source-ownership","keywords":["مالکیت سورس","سورس کد پروژه","ownership","تحویل سورس","قرارداد"],"q":{"en":"Is the project source code delivered?","fa":"سورس‌کد پروژه تحویل داده می‌شود؟"}},{"a":{"en":"Communication and collaboration are available in Persian and English, and websites and products can be delivered multilingual.","fa":"پاسخ‌گویی و همکاری به پارسی و انگلیسی انجام می‌شود و وب‌سایت‌ها و محصولات هم می‌توانند چندزبانه تحویل داده شوند."},"id":"languages","keywords":["زبان","پارسی","انگلیسی","english","language","دوزبانه"],"q":{"en":"Which languages do you support?","fa":"پشتیبانی به چه زبان‌هایی است؟"}},{"a":{"en":"Yes, coordination and delivery are done online; to start, just fill in the request form.","fa":"بله، هماهنگی‌ها و تحویل پروژه آنلاین انجام می‌شود و برای شروع فقط کافی است فرم درخواست را پر کنید."},"cta":{"label":{"en":"Submit a request","fa":"ثبت درخواست"},"url":"/service-request"},"id":"remote-work","keywords":["ریموت","remote","آنلاین","حضوری","online"],"q":{"en":"Do you work remotely?","fa":"همکاری ریموت هم انجام می‌دهید؟"}},{"a":{"en":"Yes, further development and new features after delivery are possible; just submit a new request to get the scope and price.","fa":"بله، توسعه و افزودن امکانات جدید بعد از تحویل هم قابل انجام است؛ کافی است درخواست جدید ثبت کنید تا دامنه و هزینه‌اش اعلام شود."},"id":"maintenance-dev","keywords":["توسعه بعدی","امکانات جدید","آپدیت","update","به‌روزرسانی","تغییرات"],"q":{"en":"Can I add new features later?","fa":"بعداً می‌توانم امکانات جدید اضافه کنم؟"}},{"a":{"en":"Areas of expertise: Web3 & Blockchain, Full-Stack development, AI & Automation, and Backend development.","fa":"حوزه‌های تخصصی: وب۳ و بلاک‌چین، توسعه فول‌استک، هوش مصنوعی و اتوماسیون، و توسعه بک‌اند."},"id":"expertise","keywords":["تخصص","expertise","مهارت","skills","فول‌استک","full-stack","fullstack"],"q":{"en":"What is Mehrdad Seifi's expertise?","fa":"تخصص‌های مهرداد سیفی چیست؟"}}]/*__KB_END__*/;

const FALLBACK = {
  fa: 'پاسخ دقیق این سؤال را نمی‌دانم. برای اینکه دقیق و درست راهنمایی‌تان کنم، لطفاً درخواست‌تان را در صفحه «ثبت درخواست» بفرستید تا مهرداد سیفی شخصاً بررسی کند.',
  en: "I don't know the exact answer to that question. So you get an exact reply, please send your request on the service-request page and Mehrdad Seifi will review it personally.",
};
const FALLBACK_CTA = {
  label: { fa: 'ثبت درخواست', en: 'Submit a request' },
  url: 'https://mehrdadseif.ir/service-request',
};
const MATCH_THRESHOLD = 3.2;

// ---------- ابزارهای عمومی ----------

function allowedOrigin(req) {
  const origin = req.headers.get('Origin') || '';
  if (origin === 'https://mehrdadseif.ir' || origin === 'https://www.mehrdadseif.ir'
    || origin === 'https://store.mehrdadseif.ir') return origin;
  if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return origin;
  return 'https://mehrdadseif.ir';
}

function corsHeaders(req) {
  return {
    'Access-Control-Allow-Origin': allowedOrigin(req),
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, x-admin-password',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
  };
}

function json(req, data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...corsHeaders(req) },
  });
}

async function sha256Hex(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}

function timingSafeEqual(a, b) {
  const aa = new TextEncoder().encode(String(a));
  const bb = new TextEncoder().encode(String(b));
  let diff = aa.length ^ bb.length;
  const len = Math.max(aa.length, bb.length);
  for (let i = 0; i < len; i++) diff |= (aa[i % (aa.length || 1)] || 0) ^ (bb[i % (bb.length || 1)] || 0);
  return diff === 0;
}

async function adminAuth(req, env) {
  if (!env.ADMIN_PASSWORD_HASH) return { ok: false, status: 503, error: 'admin_not_configured' };
  const pw = req.headers.get('x-admin-password') || '';
  if (!pw) return { ok: false, status: 401, error: 'unauthorized' };
  const hash = await sha256Hex(pw);
  if (!timingSafeEqual(hash, env.ADMIN_PASSWORD_HASH.toLowerCase())) {
    return { ok: false, status: 401, error: 'unauthorized' };
  }
  return { ok: true };
}

// ---------- موتور بازیابی (فقط از پایگاه دانش) ----------

const FA_STOP = new Set(['و', 'در', 'به', 'از', 'که', 'را', 'این', 'آن', 'با', 'برای', 'است', 'می', 'چه', 'چیه', 'چیست', 'چطور', 'چگونه', 'چقدر', 'چقدره', 'چنده', 'آیا', 'من', 'تو', 'ما', 'شما', 'ها', 'های', 'یک', 'یه', 'رو', 'هم', 'تا', 'بر', 'شد', 'شده', 'میشه', 'داره', 'دارم', 'کنم', 'لطفا', 'لطفاً', 'اگه', 'اگر', 'ولی', 'یا', 'پس', 'همین', 'اون', 'اینو', 'اونو', 'میخوام', 'می‌خوام', 'میتونم', 'می‌تونم']);
const EN_STOP = new Set(['the', 'a', 'an', 'is', 'are', 'do', 'does', 'how', 'what', 'where', 'when', 'can', 'i', 'to', 'of', 'in', 'on', 'for', 'and', 'or', 'my', 'me', 'it', 'this', 'that', 'please', 'with', 'get', 'will', 'would', 'should', 'about', 'there', 'your', 'you']);
const SYNONYMS = {
  'بخرم': 'خرید', 'خریدن': 'خرید', 'میخرم': 'خرید', 'نرخ': 'قیمت', 'قیمتش': 'قیمت', 'هزینه': 'قیمت',
  'purchase': 'buy', 'buying': 'buy', 'cost': 'price', 'setup': 'نصب', 'install': 'نصب',
  'support': 'پشتیبانی', 'help': 'پشتیبانی', 'کمک': 'پشتیبانی', 'فارسی': 'پارسی', 'contact': 'تماس',
  'store': 'فروشگاه', 'shop': 'فروشگاه', 'website': 'وب‌سایت', 'site': 'وب‌سایت',
};

function normalize(text) {
  return String(text || '')
    .replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/ة/g, 'ه')
    .replace(/[ً-ٰٟ]/g, '')
    .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    .replace(/‌/g, '')
    .replace(/[؟?!.,،؛:«»"''()\[\]{}<>|/\\@#$%^&*_+=~`]/g, ' ')
    .replace(/-/g, ' ')
    .toLowerCase().replace(/\s+/g, ' ').trim();
}

function detectLang(text) {
  const s = String(text || '');
  const fa = (s.match(/[؀-ۿ]/g) || []).length;
  const en = (s.match(/[a-zA-Z]/g) || []).length;
  return fa >= en ? 'fa' : 'en';
}

function tokens(text) {
  const out = [];
  for (const raw of normalize(text).split(' ')) {
    if (!raw || FA_STOP.has(raw) || EN_STOP.has(raw) || raw.length < 2) continue;
    out.push(raw);
    if (SYNONYMS[raw]) out.push(SYNONYMS[raw]);
  }
  return out;
}

function scoreEntry(entry, qTokens, qNorm) {
  let score = 0;
  let kwHits = 0;
  const noSpace = qNorm.replace(/\s+/g, '');
  for (const kwRaw of entry.keywords || []) {
    const k = normalize(kwRaw);
    if (!k) continue;
    if (k.includes(' ') && qNorm.includes(k)) { score += 3; kwHits++; }
    else if (qTokens.includes(k)) { score += 2; kwHits++; }
    // تطابق پیشوندی (فقط کلیدواژه تک‌کلمه‌ای): installation ↔ install ، تستویژه ↔ تست
    else if (!k.includes(' ') && k.length >= 4 && qTokens.some(t => t.length >= 3 && (t.startsWith(k) || k.startsWith(t)))) { score += 2; kwHits++; }
    else if (k.length >= 3 && noSpace.includes(k.replace(/\s+/g, ''))) { score += 1; kwHits++; }
  }
  const entryTokens = new Set([...tokens(entry.q?.fa || ''), ...tokens(entry.q?.en || '')]);
  if (qTokens.length && entryTokens.size) {
    const covered = qTokens.filter(t => entryTokens.has(t)).length;
    score += (covered / qTokens.length) * 2;
  }
  return { score, kwHits };
}

function findAnswer(kb, message, lang) {
  const qTokens = tokens(message);
  const qNorm = normalize(message);
  let best = null;
  for (const entry of kb) {
    const { score, kwHits } = scoreEntry(entry, qTokens, qNorm);
    if (!best || score > best.score) best = { entry, score, kwHits };
  }
  if (best && best.score >= MATCH_THRESHOLD) {
    const e = best.entry;
    const related = kb
      .filter(x => x.id !== e.id)
      .map(x => ({ x, shared: (x.keywords || []).filter(k => (e.keywords || []).includes(k)).length }))
      .filter(r => r.shared > 0)
      .sort((a, b) => b.shared - a.shared)
      .slice(0, 3)
      .map(r => r.x.q?.[lang] || r.x.q?.fa || r.x.q?.en)
      .filter(Boolean);
    return {
      matched: true,
      kb_id: e.id,
      answer: e.a?.[lang] || e.a?.fa || e.a?.en || FALLBACK[lang],
      cta: e.cta ? { label: e.cta.label?.[lang] || e.cta.label?.fa || '', url: e.cta.url } : null,
      links: e.links || [],
      suggestions: related,
      _entry: e,
    };
  }
  return {
    matched: false,
    kb_id: null,
    answer: FALLBACK[lang],
    cta: { label: FALLBACK_CTA.label[lang], url: FALLBACK_CTA.url },
    links: [],
    suggestions: [],
  };
}

// لایه اختیاری Workers AI: فقط بازنویسی پاسخِ بازیابی‌شده از پایگاه دانش؛
// هیچ واقعیتی بیرون از مدخل انتخاب‌شده تولید نمی‌شود. پیش‌فرض: خاموش.
async function aiRephrase(env, entry, message, lang, fallbackText) {
  if (env.USE_AI !== 'true' || !env.AI) return fallbackText;
  try {
    const model = env.AI_MODEL || '@cf/meta/llama-3.1-8b-instruct';
    const system = 'You are a support assistant. Answer ONLY using the knowledge below. '
      + 'Do not add facts, prices, or promises that are not in it. Keep it short. '
      + (lang === 'fa' ? 'Reply in Persian.' : 'Reply in English.');
    const out = await env.AI.run(model, {
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: `Knowledge:\n${entry.a?.[lang] || entry.a?.fa || ''}\n\nQuestion: ${message}` },
      ],
      max_tokens: 300,
    });
    const text = String(out?.response || '').trim();
    return text || fallbackText;
  } catch {
    return fallbackText;
  }
}

// ---------- پایگاه دانش ----------

async function loadKB(env) {
  if (env.KB_SEED) {
    const seed = typeof env.KB_SEED === 'string' ? JSON.parse(env.KB_SEED) : env.KB_SEED;
    return { entries: seed.entries || seed, source: 'env' };
  }
  if (env.DB) {
    try {
      const row = await env.DB.prepare('SELECT json FROM kb_store WHERE id = ?').bind(1).first();
      if (row?.json) {
        const parsed = JSON.parse(row.json);
        const entries = parsed.entries || parsed;
        if (Array.isArray(entries) && entries.length) return { entries, source: 'd1' };
      }
    } catch { /* جدول هنوز ساخته نشده؛ از نسخه جاسازی‌شده استفاده می‌شود */ }
  }
  return { entries: BUNDLED_KB, source: 'bundled' };
}

function validEntries(entries) {
  if (!Array.isArray(entries) || entries.length < 1 || entries.length > 500) return false;
  return entries.every(e => e && typeof e.id === 'string' && Array.isArray(e.keywords)
    && e.a && (typeof e.a.fa === 'string' || typeof e.a.en === 'string'));
}

// ---------- هندلرها ----------

async function handleChat(req, env, ctx) {
  let body;
  try { body = await req.json(); } catch { return json(req, { ok: false, error: 'invalid_json' }, 400); }
  const message = String(body?.message || '').trim();
  if (!message || message.length > 1000) {
    return json(req, { ok: false, error: 'invalid_message' }, 400);
  }
  const lang = (body.lang === 'en' || body.lang === 'fa') ? body.lang : detectLang(message);
  const { entries } = await loadKB(env);
  const result = findAnswer(entries, message, lang);
  if (result.matched) {
    result.answer = await aiRephrase(env, result._entry, message, lang, result.answer);
  }
  delete result._entry;
  if (env.DB) {
    const logP = env.DB.prepare(
      'INSERT INTO chat_logs (id, message, lang, matched, kb_id, created_at) VALUES (?, ?, ?, ?, ?, ?)'
    ).bind(crypto.randomUUID(), message.slice(0, 500), lang, result.matched ? 1 : 0,
      result.kb_id, new Date().toISOString()).run().catch(() => {});
    if (ctx?.waitUntil) ctx.waitUntil(logP); else await logP;
  }
  return json(req, { ok: true, lang, ...result });
}

async function handleAdminKbGet(req, env) {
  const auth = await adminAuth(req, env);
  if (!auth.ok) return json(req, { ok: false, error: auth.error }, auth.status);
  const { entries, source } = await loadKB(env);
  return json(req, { ok: true, source, count: entries.length });
}

async function handleAdminKbPost(req, env) {
  const auth = await adminAuth(req, env);
  if (!auth.ok) return json(req, { ok: false, error: auth.error }, auth.status);
  let body;
  try { body = await req.json(); } catch { return json(req, { ok: false, error: 'invalid_json' }, 400); }
  if (body?.reset === true) {
    await env.DB.prepare('DELETE FROM kb_store WHERE id = ?').bind(1).run();
    return json(req, { ok: true, source: 'bundled', count: BUNDLED_KB.length });
  }
  const entries = body?.entries || body;
  if (!validEntries(entries)) return json(req, { ok: false, error: 'invalid_kb' }, 400);
  await env.DB.prepare(
    'INSERT OR REPLACE INTO kb_store (id, json, updated_at) VALUES (?, ?, ?)'
  ).bind(1, JSON.stringify({ entries }), new Date().toISOString()).run();
  return json(req, { ok: true, source: 'd1', count: entries.length });
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const path = url.pathname;
    try {
      if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: corsHeaders(req) });
      if (path === '/health' && req.method === 'GET') {
        const { entries, source } = await loadKB(env);
        return json(req, { ok: true, service: 'mehrdad-response', kb_source: source, kb_count: entries.length, ts: new Date().toISOString() });
      }
      if (path === '/' && req.method === 'GET') {
        return json(req, { ok: true, service: 'mehrdad-response', endpoints: ['POST /api/chat', 'GET /widget.js', 'GET /health'] });
      }
      if (path === '/api/chat' && req.method === 'POST') return handleChat(req, env, ctx);
      if (path === '/widget.js' && req.method === 'GET') {
        return new Response(widgetSource(url.origin), {
          headers: {
            'Content-Type': 'application/javascript; charset=utf-8',
            'Cache-Control': 'public, max-age=300',
            ...corsHeaders(req),
          },
        });
      }
      if (path === '/api/admin/kb' && req.method === 'GET') return handleAdminKbGet(req, env);
      if (path === '/api/admin/kb' && req.method === 'POST') return handleAdminKbPost(req, env);
      return json(req, { ok: false, error: 'not_found' }, 404);
    } catch (e) {
      return json(req, { ok: false, error: 'internal_error' }, 500);
    }
  },
};

// ---------- ویجت چت (Liquid Glass، پارسی راست‌چین، خودکفا) ----------
function widgetSource(origin) {
  return WIDGET_JS.replace('__API_BASE__', origin);
}

const WIDGET_JS = `(function () {
  if (window.__msResponseWidget) return;
  window.__msResponseWidget = true;
  var API_BASE = '__API_BASE__';
  var lang = 'fa';
  var T = {
    fa: { title: 'پاسخ‌گوی هوشمند', sub: 'مهرداد سیفی — پاسخ فوری', ph: 'سؤالتان را بنویسید…', send: 'ارسال', hello: 'سلام! 👋 درباره خدمات، محصولات یا پلن‌های «ریسپانس» هر سؤالی دارید بپرسید.', err: 'اتصال برقرار نشد؛ دوباره تلاش کنید.', chips: ['چه خدماتی ارائه می‌دهید؟', 'قیمت نصب ریسپانس چقدر است؟', 'چطور پروژه‌ام را شروع کنم؟', 'راه تماس چیست؟'] },
    en: { title: 'Smart Assistant', sub: 'Mehrdad Seifi — instant answers', ph: 'Type your question…', send: 'Send', hello: 'Hi! Ask me about services, products, or the response plans.', err: 'Connection failed; please try again.', chips: ['What services do you offer?', 'How much is response installation?', 'How do I start a project?', 'How can I contact you?'] }
  };
  var style = document.createElement('style');
  style.textContent = [
    '#msrw-root{position:fixed;inset-inline-end:18px;bottom:18px;z-index:2147483000;font-family:"Yekan Bakh",Tahoma,system-ui,sans-serif}',
    '#msrw-bubble{width:60px;height:60px;border-radius:50%;border:1px solid rgba(255,255,255,.6);cursor:pointer;display:flex;align-items:center;justify-content:center;color:#fff;background:linear-gradient(145deg,rgba(10,132,255,.85),rgba(94,92,230,.85));-webkit-backdrop-filter:blur(14px) saturate(180%);backdrop-filter:blur(14px) saturate(180%);box-shadow:0 12px 32px rgba(10,60,140,.35),inset 0 1px 0 rgba(255,255,255,.5);transition:transform .18s ease}',
    '#msrw-bubble:active{transform:scale(.94)}',
    '#msrw-panel{position:absolute;bottom:74px;inset-inline-end:0;width:min(370px,calc(100vw - 24px));height:min(540px,calc(100dvh - 110px));display:none;flex-direction:column;border-radius:28px;overflow:hidden;border:1px solid rgba(255,255,255,.55);background:rgba(250,250,252,.72);-webkit-backdrop-filter:blur(26px) saturate(190%);backdrop-filter:blur(26px) saturate(190%);box-shadow:0 24px 60px rgba(15,25,55,.28),inset 0 1px 0 rgba(255,255,255,.6);color:#1c1c1e}',
    '#msrw-panel.open{display:flex}',
    '#msrw-head{padding:16px 18px 12px;display:flex;align-items:center;gap:10px;border-bottom:1px solid rgba(120,120,140,.18)}',
    '#msrw-head .t{font-weight:800;font-size:15px}',
    '#msrw-head .s{font-size:12px;opacity:.65}',
    '#msrw-lang{margin-inline-start:auto;border:1px solid rgba(120,120,140,.3);background:rgba(255,255,255,.4);border-radius:12px;padding:5px 10px;font-family:inherit;font-size:12px;cursor:pointer;color:inherit}',
    '#msrw-msgs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}',
    '.msrw-msg{max-width:86%;padding:10px 13px;border-radius:18px;font-size:13.5px;line-height:1.9;white-space:pre-wrap;word-break:break-word}',
    '.msrw-bot{align-self:flex-start;background:rgba(255,255,255,.75);border:1px solid rgba(255,255,255,.7);border-bottom-inline-start-radius:6px;box-shadow:0 4px 14px rgba(15,25,55,.08)}',
    '.msrw-user{align-self:flex-end;background:linear-gradient(145deg,#0a84ff,#5e5ce6);color:#fff;border-bottom-inline-end-radius:6px}',
    '.msrw-chips{display:flex;flex-wrap:wrap;gap:7px}',
    '.msrw-chip{border:1px solid rgba(10,132,255,.35);background:rgba(10,132,255,.08);color:#0a64c8;border-radius:999px;padding:6px 12px;font-family:inherit;font-size:12.5px;cursor:pointer}',
    '.msrw-cta{display:inline-block;margin-top:8px;background:#0a84ff;color:#fff;text-decoration:none;padding:8px 16px;border-radius:12px;font-size:13px;font-weight:700}',
    '.msrw-link{display:inline-block;margin-top:6px;margin-inline-end:6px;color:#0a64c8;font-size:12.5px}',
    '#msrw-form{display:flex;gap:8px;padding:12px;border-top:1px solid rgba(120,120,140,.18)}',
    '#msrw-input{flex:1;border:1px solid rgba(120,120,140,.3);background:rgba(255,255,255,.65);border-radius:16px;padding:11px 14px;font-family:inherit;font-size:14px;outline:none;color:#1c1c1e}',
    '#msrw-send{border:none;background:#0a84ff;color:#fff;border-radius:16px;padding:0 18px;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer}',
    '#msrw-send:disabled{opacity:.5}',
    '.msrw-typing{opacity:.6;font-size:13px}',
    '@media (prefers-color-scheme:dark){#msrw-panel{background:rgba(26,26,32,.78);color:#f5f5f7;border-color:rgba(255,255,255,.16)}.msrw-bot{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.14)}#msrw-input{background:rgba(255,255,255,.1);color:#f5f5f7}.msrw-chip{color:#6ab4ff}}'
  ].join('');
  document.head.appendChild(style);
  var root = document.createElement('div');
  root.id = 'msrw-root';
  root.setAttribute('dir', 'rtl');
  root.innerHTML = '<div id="msrw-panel" role="dialog" aria-label="chat">'
    + '<div id="msrw-head"><div><div class="t"></div><div class="s"></div></div><button id="msrw-lang" type="button">EN</button></div>'
    + '<div id="msrw-msgs"></div>'
    + '<div id="msrw-form"><input id="msrw-input" type="text" autocomplete="off"><button id="msrw-send" type="button"></button></div></div>'
    + '<button id="msrw-bubble" type="button" aria-label="chat"><svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg></button>';
  document.body.appendChild(root);
  var panel = root.querySelector('#msrw-panel');
  var msgs = root.querySelector('#msrw-msgs');
  var input = root.querySelector('#msrw-input');
  var sendBtn = root.querySelector('#msrw-send');
  var opened = false;
  function applyLang() {
    var t = T[lang];
    root.setAttribute('dir', lang === 'fa' ? 'rtl' : 'ltr');
    root.querySelector('#msrw-head .t').textContent = t.title;
    root.querySelector('#msrw-head .s').textContent = t.sub;
    root.querySelector('#msrw-lang').textContent = lang === 'fa' ? 'EN' : 'فا';
    input.placeholder = t.ph;
    sendBtn.textContent = t.send;
  }
  function scrollDown() { msgs.scrollTop = msgs.scrollHeight; }
  function addMsg(text, who, extra) {
    var d = document.createElement('div');
    d.className = 'msrw-msg ' + (who === 'user' ? 'msrw-user' : 'msrw-bot');
    d.textContent = text;
    if (extra) {
      if (extra.cta && extra.cta.url) {
        var a = document.createElement('a');
        a.className = 'msrw-cta'; a.href = extra.cta.url; a.textContent = extra.cta.label || '→';
        d.appendChild(document.createElement('br')); d.appendChild(a);
      }
      (extra.links || []).forEach(function (l) {
        var la = document.createElement('a');
        la.className = 'msrw-link'; la.href = l.url; la.target = '_blank'; la.rel = 'noopener'; la.textContent = l.label;
        d.appendChild(document.createElement('br')); d.appendChild(la);
      });
    }
    msgs.appendChild(d);
    if (extra && extra.suggestions && extra.suggestions.length) addChips(extra.suggestions);
    scrollDown();
    return d;
  }
  function addChips(list) {
    var wrap = document.createElement('div');
    wrap.className = 'msrw-chips';
    list.forEach(function (q) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'msrw-chip'; b.textContent = q;
      b.addEventListener('click', function () { ask(q); });
      wrap.appendChild(b);
    });
    msgs.appendChild(wrap);
    scrollDown();
  }
  function ask(text) {
    var q = String(text || input.value || '').trim();
    if (!q) return;
    input.value = '';
    addMsg(q, 'user');
    sendBtn.disabled = true;
    var typing = addMsg('…', 'bot');
    typing.classList.add('msrw-typing');
    fetch(API_BASE + '/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: q, lang: lang })
    }).then(function (r) { return r.json(); }).then(function (d) {
      typing.remove();
      if (d && d.ok) addMsg(d.answer, 'bot', d);
      else addMsg(T[lang].err, 'bot');
    }).catch(function () {
      typing.remove();
      addMsg(T[lang].err, 'bot');
    }).then(function () { sendBtn.disabled = false; input.focus(); });
  }
  root.querySelector('#msrw-bubble').addEventListener('click', function () {
    panel.classList.toggle('open');
    if (panel.classList.contains('open')) {
      if (!opened) { opened = true; addMsg(T[lang].hello, 'bot'); addChips(T[lang].chips); }
      input.focus();
    }
  });
  root.querySelector('#msrw-lang').addEventListener('click', function () {
    lang = lang === 'fa' ? 'en' : 'fa';
    applyLang();
    msgs.innerHTML = '';
    opened = true;
    addMsg(T[lang].hello, 'bot');
    addChips(T[lang].chips);
  });
  sendBtn.addEventListener('click', function () { ask(); });
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') ask(); });
  applyLang();
})();`;
