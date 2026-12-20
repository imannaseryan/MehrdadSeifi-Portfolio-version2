// ─────────────────────────────────────────────────────────────────────────────
// site-data.ts — Mehrdad Seifi portfolio (mehrdadseif.ir)
// Typed content layer for the new pages (products, FAQ, articles index,
// service-request form). Copy this file to <repo>/lib/site-data.ts.
//
// Source of facts: the existing single-page site (app/page.tsx) + confirmed
// product facts supplied by the owner team. Anything NOT confirmed is marked
// with a TODO_MEHRDAD comment instead of being invented. Search this file for
// "TODO_MEHRDAD" and answer those questions before launch.
// ─────────────────────────────────────────────────────────────────────────────

export type Lang = "fa" | "en";

export interface BilingualText {
  fa: string;
  en: string;
}

export interface FaqItem {
  question: BilingualText;
  answer: BilingualText;
}

export interface Product {
  slug: string;
  title: BilingualText;
  type: BilingualText;
  tech: string[];
  link: string;
  image: string;
  /** One-line summary used in cards and meta descriptions. */
  summary: BilingualText;
  /** What it is — 2–4 sentences. */
  whatItIs: BilingualText;
  /** Who it is for. */
  whoFor: BilingualText;
  /** Key capabilities — only capabilities confirmed from repo facts. */
  capabilities: BilingualText[];
  /** Commercial note (pricing / availability) when confirmed; else null. */
  commercialNote: BilingualText | null;
  faqs: FaqItem[];
}

export interface Service {
  id: string;
  title: BilingualText;
  description: BilingualText;
  skills: string;
}

export const siteInfo = {
  name: { fa: "مهرداد سیفی", en: "Mehrdad Seifi" } as BilingualText,
  role: {
    fa: "مهندس ارشد بلاکچین و فول‌استک",
    en: "Senior Blockchain & Full-Stack Engineer",
  } as BilingualText,
  url: "https://mehrdadseif.ir",
  email: "info@mehrdadseif.ir",
  telegram: "https://t.me/Mehrdadseifii",
  telegramHandle: "@Mehrdadseifii",
  github: "https://github.com/mehrdadseifi2004-blockchain",
  linkedin: "https://www.linkedin.com/in/mehrdad-seifi-23a7b329/",
  store: "https://store.mehrdadseif.ir",
  stats: [
    { value: "8+", label: { fa: "سال تجربه", en: "Years Experience" } as BilingualText },
    { value: "20+", label: { fa: "پروژه تکمیل‌شده", en: "Completed Projects" } as BilingualText },
    { value: "10+", label: { fa: "مشتری راضی", en: "Happy Clients" } as BilingualText },
  ],
  experienceSince: 2018,
} as const;

export const services: Service[] = [
  {
    id: "web-development",
    title: { fa: "توسعه وب", en: "Web Development" },
    description: {
      fa: "توسعه اپلیکیشن‌های وب مدرن، سریع و مقیاس‌پذیر با Next.js، React و Node.js.",
      en: "Modern, fast and scalable web applications using Next.js, React, Node.js and more.",
    },
    skills: "Next.js • React • TypeScript • Node.js • REST APIs",
  },
  {
    id: "ui-ux-design",
    title: { fa: "طراحی UI/UX", en: "UI/UX Design" },
    description: {
      fa: "طراحی رابط‌های کاربری تمیز، مدرن و کاربرمحور.",
      en: "Clean, modern and user-focused interfaces that make an impact.",
    },
    skills: "UI Design • UX • Design Systems",
  },
  {
    id: "digital-products",
    title: { fa: "محصولات دیجیتال", en: "Digital Products" },
    description: {
      fa: "از ایده تا عرضه؛ ساخت محصولات دیجیتال که مشکلات واقعی را حل می‌کنند.",
      en: "From concept to launch, digital products that solve real problems.",
    },
    skills: "Product Engineering • MVPs • E-commerce",
  },
  {
    id: "consulting",
    title: { fa: "مشاوره فنی", en: "Consulting" },
    description: {
      fa: "مشاوره فنی برای استارتاپ‌ها و کسب‌وکارهایی که به دنبال رشد هستند.",
      en: "Technical consulting for startups and businesses looking to grow.",
    },
    skills: "Architecture • Web3 • Backend • Automation",
  },
  {
    id: "blockchain-web3",
    title: { fa: "بلاکچین و Web3", en: "Blockchain & Web3" },
    description: {
      fa: "قراردادهای هوشمند، توکن، DApp و پلتفرم‌های DeFi روی BSC و شبکه‌های EVM.",
      en: "Smart contracts, tokens, DApps and DeFi platforms on BSC and EVM networks.",
    },
    skills: "Solidity • BEP-20 • DeFi • Web3 APIs",
  },
  {
    id: "ai-automation",
    title: { fa: "هوش مصنوعی و اتوماسیون", en: "AI & Automation" },
    description: {
      fa: "اپلیکیشن‌های مبتنی بر هوش مصنوعی و گردش‌کارهای خودکار برای کاهش کار دستی.",
      en: "AI-powered applications and automated workflows that reduce manual work.",
    },
    skills: "LLMs • AI Applications • n8n • Bots • Automation",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// PRODUCTS
// Capabilities below are limited to what the existing site states. Where a
// commercial fact (price, licence terms, status) is not confirmed, the FAQ
// says so honestly and a TODO_MEHRDAD comment marks the open question.
// ─────────────────────────────────────────────────────────────────────────────

export const products: Product[] = [
  {
    slug: "jahane-emrooz",
    title: { fa: "جهان امروز (Jahane Emrooz)", en: "Jahane Emrooz" },
    type: { fa: "فروشگاه اینترنتی / محصولات دیجیتال", en: "E-commerce / Digital Store" },
    tech: ["Next.js", "TypeScript", "Medusa"],
    link: "https://todaysworld.ir",
    image: "/images/jahan-emrooz-commerce.png",
    summary: {
      fa: "فروشگاه اینترنتی مدرن برای معرفی و خرید محصولات دیجیتال، ساخته‌شده با Next.js و Medusa.",
      en: "A modern e-commerce platform for discovering and purchasing digital products, built with Next.js and Medusa.",
    },
    whatItIs: {
      fa: "جهان امروز یک فروشگاه اینترنتی برای محصولات دیجیتال است که با Next.js و TypeScript در فرانت‌اند و Medusa به‌عنوان هستهٔ تجارت (commerce core) ساخته شده است. نسخهٔ زنده در todaysworld.ir در دسترس است و سورس تجاری آن در فروشگاه مهرداد سیفی (store.mehrdadseif.ir) عرضه می‌شود.",
      en: "Jahane Emrooz is an online store for digital products, built with Next.js and TypeScript on the frontend and Medusa as the commerce core. The live store runs at todaysworld.ir, and its commercial source code is sold at store.mehrdadseif.ir.",
    },
    whoFor: {
      fa: "برای کسب‌وکارها و تیم‌هایی که می‌خواهند محصولات دیجیتال بفروشند و به‌جای ساخت فروشگاه از صفر، از یک سورس آماده و قابل‌توسعه شروع کنند.",
      en: "For businesses and teams that sell digital products and want to start from a production-ready, extensible source instead of building a store from scratch.",
    },
    capabilities: [
      {
        fa: "فرانت‌اند Next.js + TypeScript برای سرعت و سئو",
        en: "Next.js + TypeScript frontend for speed and SEO",
      },
      {
        fa: "هستهٔ تجارت Medusa برای مدیریت محصول و سفارش",
        en: "Medusa commerce core for product and order management",
      },
      {
        fa: "سورس تجاری آمادهٔ استفاده و قابل سفارشی‌سازی",
        en: "Production-ready commercial source, ready to customize",
      },
      // TODO_MEHRDAD: confirm the exact capability list of the source packages
      // (payment gateways, licence/delivery flow, admin features, updates).
    ],
    commercialNote: {
      fa: "سورس در store.mehrdadseif.ir در ۵ پکیج عرضه می‌شود: ۱۴٫۹، ۲۹٫۹، ۳۹٫۹، ۹۹ و ۱۹۹ میلیون تومان. تفاوت دقیق پکیج‌ها در صفحهٔ فروشگاه مشخص است؛ برای انتخاب پکیج مناسب، درخواست خدمت ثبت کنید.",
      en: "The source is sold at store.mehrdadseif.ir in 5 packages: 14.9M, 29.9M, 39.9M, 99M and 199M Toman. Package differences are listed on the store page; use the service-request form for help choosing.",
    },
    faqs: [
      {
        question: { fa: "جهان امروز چیست؟", en: "What is Jahane Emrooz?" },
        answer: {
          fa: "یک فروشگاه اینترنتی محصولات دیجیتال با فرانت‌اند Next.js و هستهٔ تجارت Medusa است که نسخهٔ زنده‌اش در todaysworld.ir فعال است.",
          en: "A digital-products e-commerce store with a Next.js frontend and a Medusa commerce core; the live version runs at todaysworld.ir.",
        },
      },
      {
        question: { fa: "سورس فروشگاه را چطور می‌توانم بخرم؟", en: "How can I buy the store source code?" },
        answer: {
          fa: "سورس تجاری در store.mehrdadseif.ir عرضه می‌شود. اگر برای انتخاب پکیج یا نصب راهنمایی می‌خواهید، از فرم «دریافت خدمت» درخواست ثبت کنید.",
          en: "The commercial source is available at store.mehrdadseif.ir. For help choosing a package or with installation, submit a service request.",
        },
      },
      {
        question: { fa: "پکیج‌ها چه تفاوتی با هم دارند؟", en: "How do the packages differ?" },
        answer: {
          fa: "سورس در ۵ سطح قیمتی (۱۴٫۹ تا ۱۹۹ میلیون تومان) عرضه می‌شود و جزئیات هر پکیج در صفحهٔ فروشگاه آمده است. برای مقایسهٔ دقیق و انتخاب متناسب با نیازتان، درخواست مشاوره ثبت کنید.",
          en: "The source comes in 5 price tiers (14.9M–199M Toman) with details on the store page. Request a consultation for an exact comparison matched to your needs.",
        },
        // TODO_MEHRDAD: list the concrete differences between the 5 packages
        // (features, licence scope, support, updates) so this answer can be specific.
      },
      {
        question: { fa: "آیا نصب و راه‌اندازی هم انجام می‌دهید؟", en: "Do you also handle installation and setup?" },
        answer: {
          fa: "برای نصب، راه‌اندازی و سفارشی‌سازی می‌توانید از فرم «دریافت خدمت» درخواست ثبت کنید تا شرایط و زمان‌بندی دقیق اعلام شود.",
          en: "For installation, setup and customization, submit a service request and you will receive exact terms and timing.",
        },
        // TODO_MEHRDAD: confirm whether installation is included in any package
        // or sold separately, and typical setup time.
      },
      {
        question: { fa: "چرا Medusa برای هستهٔ فروشگاه انتخاب شده است؟", en: "Why Medusa as the commerce core?" },
        answer: {
          fa: "Medusa یک هستهٔ تجارت متن‌باز و ماژولار است؛ یعنی منطق محصول و سفارش از فرانت‌اند جداست و فروشگاه بدون بازنویسی کامل قابل توسعه می‌ماند. فرانت‌اند Next.js هم سرعت و سئوی صفحات محصول را تأمین می‌کند.",
          en: "Medusa is an open-source, modular commerce core: product and order logic stays separate from the frontend, so the store can grow without a rewrite. The Next.js frontend provides speed and SEO for product pages.",
        },
      },
      {
        question: { fa: "آیا می‌توانم فروشگاه مشابهی برای کسب‌وکارم سفارش دهم؟", en: "Can I order a similar store for my business?" },
        answer: {
          fa: "بله. از فرم «دریافت خدمت» نوع خدمت «محصولات دیجیتال» یا «توسعه وب» را انتخاب کنید و نیازتان را توضیح دهید؛ برآورد هزینه و زمان پس از بررسی اعلام می‌شود.",
          en: "Yes. Choose “Digital Products” or “Web Development” in the service-request form and describe your needs; you will receive a cost and timeline estimate after review.",
        },
      },
    ],
  },
  {
    slug: "sarraff",
    title: { fa: "صراف (Sarraff)", en: "Sarraff" },
    type: { fa: "دیفای / صرافی غیرمتمرکز", en: "DeFi / Decentralized Exchange" },
    tech: ["Next.js", "TypeScript", "Solidity", "Web3"],
    link: "https://sarraff.in/",
    image: "/images/sarraff.png",
    summary: {
      fa: "پلتفرم DeFi روی Binance Smart Chain برای سواپ توکن، مدیریت نقدینگی و مینت توکن KRNT.",
      en: "A DeFi platform on Binance Smart Chain for token swapping, liquidity management and KRNT token minting.",
    },
    whatItIs: {
      fa: "صراف یک پلتفرم مالی غیرمتمرکز (DeFi) روی شبکهٔ Binance Smart Chain است که سواپ توکن، مدیریت نقدینگی و مینت توکن KRNT را ارائه می‌دهد. فرانت‌اند با Next.js و TypeScript و بخش بلاکچین با Solidity و ابزارهای Web3 ساخته شده است.",
      en: "Sarraff is a decentralized finance (DeFi) platform on Binance Smart Chain offering token swapping, liquidity management and KRNT token minting. The frontend is built with Next.js and TypeScript; the blockchain layer uses Solidity and Web3 tooling.",
    },
    whoFor: {
      fa: "برای کاربران و تیم‌های Web3 که به سواپ و نقدینگی روی BSC نیاز دارند، و برای بنیان‌گذارانی که می‌خواهند یک DEX یا محصول DeFi مشابه بسازند.",
      en: "For Web3 users and teams that need swapping and liquidity on BSC, and for founders who want to build a similar DEX or DeFi product.",
    },
    capabilities: [
      { fa: "سواپ توکن روی Binance Smart Chain", en: "Token swapping on Binance Smart Chain" },
      { fa: "مدیریت نقدینگی (Liquidity)", en: "Liquidity management" },
      { fa: "مینت توکن KRNT", en: "KRNT token minting" },
      { fa: "یکپارچه‌سازی Web3 و اتصال کیف پول", en: "Web3 integration and wallet connection" },
      // TODO_MEHRDAD: confirm current live feature set (pairs, chains, fees)
      // before expanding this list.
    ],
    commercialNote: null,
    // TODO_MEHRDAD: is Sarraff source/white-label offered for sale, and at what
    // terms? If yes, add pricing here.
    faqs: [
      {
        question: { fa: "صراف روی چه شبکه‌ای کار می‌کند؟", en: "Which network does Sarraff run on?" },
        answer: {
          fa: "صراف روی Binance Smart Chain (BSC) ساخته شده است.",
          en: "Sarraff is built on Binance Smart Chain (BSC).",
        },
      },
      {
        question: { fa: "صراف چه امکاناتی دارد؟", en: "What does Sarraff offer?" },
        answer: {
          fa: "سواپ توکن، مدیریت نقدینگی و مینت توکن KRNT از امکانات اصلی پلتفرم هستند.",
          en: "Token swapping, liquidity management and KRNT token minting are the platform's core features.",
        },
      },
      {
        question: { fa: "برای استفاده از صراف به چه چیزی نیاز دارم؟", en: "What do I need to use Sarraff?" },
        answer: {
          fa: "یک کیف پول سازگار با BSC و مقداری BNB برای کارمزد شبکه. جزئیات دقیق و جفت‌ارزهای فعال را در خود سایت sarraff.in ببینید.",
          en: "A BSC-compatible wallet and some BNB for network fees. See sarraff.in for current pairs and details.",
        },
      },
      {
        question: { fa: "آیا می‌توانم DEX مشابهی سفارش دهم؟", en: "Can I order a similar DEX?" },
        answer: {
          fa: "بله؛ توسعهٔ محصولات DeFi و DEX جزو خدمات بلاکچین و Web3 است. از فرم «دریافت خدمت» درخواست ثبت کنید تا دامنهٔ کار، زمان و هزینه برآورد شود.",
          en: "Yes — DeFi and DEX development is part of the Blockchain & Web3 service. Submit a service request to scope the work, timeline and cost.",
        },
      },
      {
        question: { fa: "ساخت یک DEX روی BSC شامل چه بخش‌هایی است؟", en: "What does building a DEX on BSC involve?" },
        answer: {
          fa: "قراردادهای هوشمند سواپ و نقدینگی، فرانت‌اند اتصال کیف پول، مدیریت قیمت و اسلیپیج، و تست روی تست‌نت پیش از عرضه. در مقالهٔ «چطور یک DEX روی BSC ساخته می‌شود» مراحل را کامل توضیح داده‌ایم.",
          en: "Swap and liquidity smart contracts, a wallet-connected frontend, price/slippage handling, and testnet testing before launch. The article “How a DEX Is Built on BSC” walks through the stages.",
        },
      },
      {
        question: { fa: "هزینهٔ ساخت DEX چقدر است؟", en: "How much does it cost to build a DEX?" },
        answer: {
          fa: "هزینه به دامنهٔ کار بستگی دارد: تعداد قراردادها، نیاز به استخر نقدینگی اختصاصی، طراحی و امنیت. پس از ثبت درخواست و بررسی نیازها، برآورد شفاف ارائه می‌شود.",
          en: "Cost depends on scope: number of contracts, custom liquidity pools, design and security work. After a service request and needs review, you receive a transparent estimate.",
        },
      },
    ],
  },
  {
    slug: "krnt",
    title: { fa: "کارنت (KRNT)", en: "KRNT" },
    type: { fa: "پلتفرم سرمایه‌گذاری / Web3", en: "Investment / Web3 Platform" },
    tech: ["Next.js", "TypeScript", "Backend"],
    link: "https://krnt.in/",
    image: "/images/krnt.png",
    summary: {
      fa: "پلتفرم سرمایه‌گذاری برای ارتباط سرمایه‌گذاران با ایده‌ها و فرصت‌های تجاری امیدوارکننده.",
      en: "An investment platform connecting investors with promising business ideas and opportunities.",
    },
    whatItIs: {
      fa: "KRNT یک پلتفرم سرمایه‌گذاری و Web3 است که سرمایه‌گذاران را به ایده‌ها و فرصت‌های تجاری وصل می‌کند. این پلتفرم با Next.js و TypeScript و یک بک‌اند اختصاصی ساخته شده و در krnt.in در دسترس است.",
      en: "KRNT is an investment and Web3 platform connecting investors with business ideas and opportunities. It is built with Next.js, TypeScript and a dedicated backend, and is live at krnt.in.",
    },
    whoFor: {
      fa: "برای سرمایه‌گذاران و صاحبان ایده که به‌دنبال بستری برای معرفی و بررسی فرصت‌های تجاری هستند.",
      en: "For investors and idea owners looking for a platform to present and evaluate business opportunities.",
    },
    capabilities: [
      { fa: "معرفی و نمایش فرصت‌های سرمایه‌گذاری", en: "Presenting investment opportunities" },
      { fa: "ارتباط سرمایه‌گذار با صاحب ایده", en: "Connecting investors with idea owners" },
      { fa: "زیرساخت Web3 در کنار بک‌اند اختصاصی", en: "Web3 infrastructure with a dedicated backend" },
      // TODO_MEHRDAD: confirm KRNT platform feature list as shown on krnt.in.
    ],
    commercialNote: null,
    faqs: [
      {
        question: { fa: "KRNT چیست؟", en: "What is KRNT?" },
        answer: {
          fa: "یک پلتفرم سرمایه‌گذاری و Web3 برای اتصال سرمایه‌گذاران به ایده‌ها و فرصت‌های تجاری است؛ نسخهٔ زنده در krnt.in قرار دارد.",
          en: "An investment and Web3 platform connecting investors with business ideas and opportunities; the live version is at krnt.in.",
        },
      },
      {
        question: { fa: "توکن KRNT چه ارتباطی با پلتفرم دارد؟", en: "How does the KRNT token relate to the platform?" },
        answer: {
          fa: "توکن KRNT یک توکن BEP-20 روی BSC است که در اکوسیستم KRNT استفاده می‌شود؛ جزئیات توکن را در صفحهٔ «توکن KRNT» ببینید.",
          en: "The KRNT token is a BEP-20 token on BSC used within the KRNT ecosystem; see the KRNT Token page for details.",
        },
      },
      {
        question: { fa: "آیا پلتفرم مشابهی برای کسب‌وکار من ساخته می‌شود؟", en: "Can a similar platform be built for my business?" },
        answer: {
          fa: "بله؛ پلتفرم‌های سرمایه‌گذاری و Web3 جزو خدمات توسعهٔ وب و بلاکچین هستند. درخواست خود را از فرم «دریافت خدمت» ثبت کنید.",
          en: "Yes — investment and Web3 platforms fall under the web development and blockchain services. Submit your request via the service-request form.",
        },
      },
      {
        question: { fa: "KRNT با چه تکنولوژی‌هایی ساخته شده است؟", en: "What technologies is KRNT built with?" },
        answer: {
          fa: "Next.js و TypeScript در فرانت‌اند و یک بک‌اند اختصاصی برای منطق پلتفرم.",
          en: "Next.js and TypeScript on the frontend with a dedicated backend for platform logic.",
        },
      },
      {
        question: { fa: "برای همکاری با KRNT از کجا شروع کنم؟", en: "Where do I start to work with KRNT?" },
        answer: {
          fa: "از خود سایت krnt.in شروع کنید؛ برای همکاری فنی یا توسعهٔ محصول مرتبط، از فرم «دریافت خدمت» همین سایت پیام بفرستید.",
          en: "Start at krnt.in; for technical collaboration or related product development, use this site's service-request form.",
        },
      },
    ],
  },
  {
    slug: "krnt-token",
    title: { fa: "توکن KRNT", en: "KRNT Token" },
    type: { fa: "توکن BEP-20 / DeFi", en: "BEP-20 Token / DeFi" },
    tech: ["Solidity", "Binance Smart Chain", "Tokenomics"],
    link: "https://dex.coinmarketcap.com/token/bsc/0xa0dcd9f952842e2e2e5e5441cc50007d169ace5b/",
    image: "/images/krnttoken.png",
    summary: {
      fa: "توکن BEP-20 آمادهٔ Production روی BSC با مالیات پویا، محافظت در برابر دامپ، نقدینگی خودکار و پاداش Reflection.",
      en: "A production-ready BEP-20 token on BSC with dynamic taxation, anti-dump protection, auto-liquidity and reflection rewards.",
    },
    whatItIs: {
      fa: "توکن KRNT یک توکن BEP-20 روی Binance Smart Chain است که با Solidity نوشته شده و مکانیزم‌هایی مثل مالیات پویا، محافظت در برابر Dump، نقدینگی خودکار (Auto-Liquidity) و پاداش‌های Reflection دارد. آدرس قرارداد روی BSCScan قابل مشاهده است.",
      en: "The KRNT token is a BEP-20 token on Binance Smart Chain written in Solidity, with mechanisms such as dynamic taxation, anti-dump protection, auto-liquidity and reflection rewards. The contract address is viewable on BSCScan.",
    },
    whoFor: {
      fa: "برای تیم‌هایی که به توکن BEP-20 با توکنومیکس قابل‌تنظیم نیاز دارند و می‌خواهند قراردادشان از صفر و متناسب با مدل اقتصادی پروژه طراحی شود.",
      en: "For teams that need a BEP-20 token with configurable tokenomics, designed from scratch around their project's economic model.",
    },
    capabilities: [
      { fa: "مالیات پویا (Dynamic Tax) قابل تنظیم", en: "Configurable dynamic tax" },
      { fa: "محافظت در برابر Dump", en: "Anti-dump protection" },
      { fa: "نقدینگی خودکار (Auto-Liquidity)", en: "Auto-liquidity" },
      { fa: "پاداش Reflection برای هولدرها", en: "Reflection rewards for holders" },
      { fa: "قابلیت Mint، Burn و Pause در قرارداد", en: "Mint, burn and pause functions in the contract" },
    ],
    commercialNote: null,
    faqs: [
      {
        question: { fa: "توکن KRNT روی چه شبکه‌ای است؟", en: "Which network is the KRNT token on?" },
        answer: {
          fa: "روی Binance Smart Chain با استاندارد BEP-20. آدرس قرارداد: 0xA0dcd9f952842E2e2e5E5441CC50007d169AcE5B",
          en: "On Binance Smart Chain as a BEP-20 token. Contract address: 0xA0dcd9f952842E2e2e5E5441CC50007d169AcE5B",
        },
      },
      {
        question: { fa: "مالیات پویا و Reflection یعنی چه؟", en: "What do dynamic tax and reflection mean?" },
        answer: {
          fa: "مالیات پویا یعنی نرخ کارمزد تراکنش‌های توکن قابل تنظیم است؛ Reflection یعنی بخشی از کارمزدها میان هولدرها بازتوزیع می‌شود. نرخ‌های دقیق هر پروژه به مدل اقتصادی آن بستگی دارد.",
          en: "Dynamic tax means the token's transaction fee rate is adjustable; reflection means part of the fees is redistributed to holders. Exact rates depend on each project's economic model.",
        },
      },
      {
        question: { fa: "آیا برای پروژهٔ من هم توکن ساخته می‌شود؟", en: "Can a token be built for my project?" },
        answer: {
          fa: "بله؛ طراحی و توسعهٔ توکن BEP-20 و قرارداد هوشمند جزو خدمات بلاکچین است. مدل اقتصادی و نیازهایتان را در فرم «دریافت خدمت» توضیح دهید.",
          en: "Yes — BEP-20 token and smart-contract development is part of the blockchain service. Describe your economic model and requirements in the service-request form.",
        },
      },
      {
        question: { fa: "قرارداد توکن چطور تحویل داده می‌شود؟", en: "How is the token contract delivered?" },
        answer: {
          fa: "قرارداد از صفر طراحی و روی شبکه Deploy می‌شود و آدرس آن روی BSCScan قابل بررسی است. جزئیات تحویل (مالکیت، مستندات، تست) پیش از شروع پروژه شفاف توافق می‌شود.",
          en: "The contract is designed from scratch and deployed on-chain, verifiable on BSCScan. Delivery details (ownership, documentation, testing) are agreed transparently before the project starts.",
        },
        // TODO_MEHRDAD: confirm delivery terms: ownership transfer, audit
        // support, testnet process, and whether source is handed over.
      },
      {
        question: { fa: "هزینهٔ ساخت توکن چقدر است؟", en: "How much does token development cost?" },
        answer: {
          fa: "به پیچیدگی توکنومیکس و قابلیت‌های موردنیاز بستگی دارد. پس از ثبت درخواست و بررسی مدل اقتصادی پروژه، برآورد اعلام می‌شود.",
          en: "It depends on tokenomics complexity and required features. After a service request and review of your economic model, you receive an estimate.",
        },
      },
      {
        question: { fa: "آیا دربارهٔ قیمت یا سود توکن تضمینی داده می‌شود؟", en: "Is any token price or profit guaranteed?" },
        answer: {
          fa: "خیر. هیچ تضمینی دربارهٔ قیمت یا سود هیچ توکنی داده نمی‌شود؛ خدمت ارائه‌شده توسعهٔ فنی قرارداد و زیرساخت است.",
          en: "No. No guarantee is made about any token's price or profit; the service provided is technical contract and infrastructure development.",
        },
      },
    ],
  },
  {
    slug: "krnt-smart-contract",
    title: { fa: "قرارداد هوشمند KRNT", en: "KRNT Smart Contract" },
    type: { fa: "بلاکچین / توسعه قرارداد هوشمند", en: "Blockchain / Smart Contract Development" },
    tech: ["Solidity", "BEP-20", "BSC", "DeFi"],
    link: "https://bscscan.com/address/0xA0dcd9f952842E2e2e5E5441CC50007d169AcE5B",
    image: "/images/krntblockchain.png",
    summary: {
      fa: "قرارداد هوشمند BEP-20 در سطح Production، طراحی و Deploy شده از صفر با Mint، Burn، Pause و مالیات پویا.",
      en: "A production-grade BEP-20 smart contract designed and deployed from scratch with minting, burning, pausing and dynamic tax.",
    },
    whatItIs: {
      fa: "این پروژه نمونه‌ای از توسعهٔ قرارداد هوشمند از صفر است: یک قرارداد BEP-20 با Solidity که قابلیت‌های Mint، Burn، Pause، مالیات پویا و یکپارچه‌سازی با DeFi را دارد و روی BSC Deploy شده است؛ کد و تراکنش‌هایش روی BSCScan قابل مشاهده‌اند.",
      en: "This project showcases smart-contract development from scratch: a Solidity BEP-20 contract with mint, burn, pause, dynamic tax and DeFi integration, deployed on BSC and verifiable on BSCScan.",
    },
    whoFor: {
      fa: "برای پروژه‌های Web3 که به قرارداد هوشمند اختصاصی — نه قالب آماده — با قابلیت‌های کنترلی و اقتصادی مشخص نیاز دارند.",
      en: "For Web3 projects that need a custom smart contract — not an off-the-shelf template — with specific control and economic features.",
    },
    capabilities: [
      { fa: "طراحی و Deploy قرارداد از صفر با Solidity", en: "Contract design and deployment from scratch in Solidity" },
      { fa: "Mint و Burn توکن", en: "Token minting and burning" },
      { fa: "Pause برای توقف اضطراری", en: "Pause for emergency stops" },
      { fa: "مالیات پویا و یکپارچه‌سازی DeFi", en: "Dynamic tax and DeFi integration" },
    ],
    commercialNote: null,
    faqs: [
      {
        question: { fa: "قرارداد هوشمند را کجا می‌توانم بررسی کنم؟", en: "Where can I inspect the contract?" },
        answer: {
          fa: "روی BSCScan با آدرس 0xA0dcd9f952842E2e2e5E5441CC50007d169AcE5B",
          en: "On BSCScan at 0xA0dcd9f952842E2e2e5E5441CC50007d169AcE5B",
        },
      },
      {
        question: { fa: "قابلیت Pause چه کاربردی دارد؟", en: "What is the pause feature for?" },
        answer: {
          fa: "Pause امکان توقف موقت عملکرد قرارداد در شرایط اضطراری را می‌دهد تا از آسیب بیشتر جلوگیری شود؛ استفاده از آن تابع سیاست مالک قرارداد است.",
          en: "Pause allows temporarily halting contract operations in emergencies to prevent further damage; its use follows the contract owner's policy.",
        },
      },
      {
        question: { fa: "آیا قراردادهای دیگری هم توسعه می‌دهید؟", en: "Do you develop other kinds of contracts?" },
        answer: {
          fa: "بله؛ توسعهٔ قرارداد هوشمند، DApp و یکپارچه‌سازی Web3 جزو تخصص‌های اصلی است. نیازتان را در فرم «دریافت خدمت» شرح دهید.",
          en: "Yes — smart contracts, DApps and Web3 integrations are core expertise. Describe your needs in the service-request form.",
        },
      },
      {
        question: { fa: "قبل از Deploy چه تست‌هایی انجام می‌شود؟", en: "What testing happens before deployment?" },
        answer: {
          fa: "روند استاندارد شامل تست روی تست‌نت و بازبینی منطق قرارداد پیش از Deploy روی شبکهٔ اصلی است؛ دامنهٔ دقیق تست و بازبینی امنیتی پیش از شروع پروژه توافق می‌شود.",
          en: "The standard process includes testnet testing and contract-logic review before mainnet deployment; the exact testing and security-review scope is agreed before the project starts.",
        },
        // TODO_MEHRDAD: confirm testing/audit process you actually follow and
        // whether third-party audits are arranged.
      },
      {
        question: { fa: "زمان توسعهٔ یک قرارداد هوشمند چقدر است؟", en: "How long does smart-contract development take?" },
        answer: {
          fa: "به پیچیدگی منطق قرارداد بستگی دارد؛ یک توکن استاندارد سریع‌تر از یک سیستم DeFi چندقراردادی آماده می‌شود. پس از بررسی نیازها، زمان‌بندی دقیق اعلام می‌شود.",
          en: "It depends on contract complexity; a standard token is faster than a multi-contract DeFi system. An exact timeline follows the requirements review.",
        },
      },
    ],
  },
  {
    slug: "electroniro",
    title: { fa: "الکترون نیرو (Electroniro)", en: "Electroniro" },
    type: { fa: "مهندسی / وب‌سایت شرکتی", en: "Engineering / Corporate Website" },
    tech: ["Next.js", "TypeScript", "UI Design"],
    link: "https://electroniro.ir/",
    image: "/images/electroniro.png",
    summary: {
      fa: "وب‌سایت شرکتی برای مجموعهٔ مهندسی متخصص در سیستم‌های برق صنعتی و اتوماسیون.",
      en: "A corporate website for an engineering company specializing in industrial electrical systems and automation.",
    },
    whatItIs: {
      fa: "الکترون نیرو وب‌سایت شرکتی یک مجموعهٔ مهندسی در حوزهٔ سیستم‌های برق صنعتی و اتوماسیون است که با Next.js و TypeScript و طراحی رابط کاربری اختصاصی ساخته شده است.",
      en: "Electroniro is the corporate website of an engineering company working in industrial electrical systems and automation, built with Next.js, TypeScript and custom UI design.",
    },
    whoFor: {
      fa: "برای شرکت‌های مهندسی و صنعتی که به وب‌سایت شرکتی حرفه‌ای برای معرفی خدمات و جلب اعتماد مشتری سازمانی نیاز دارند.",
      en: "For engineering and industrial companies that need a professional corporate website to present services and build B2B trust.",
    },
    capabilities: [
      { fa: "طراحی و توسعهٔ وب‌سایت شرکتی با Next.js", en: "Corporate website design and development with Next.js" },
      { fa: "رابط کاربری اختصاصی متناسب با هویت صنعتی برند", en: "Custom UI matched to an industrial brand identity" },
      // TODO_MEHRDAD: confirm Electroniro site sections/features (services,
      // projects, contact forms, languages) to enrich this list.
    ],
    commercialNote: null,
    faqs: [
      {
        question: { fa: "الکترون نیرو در چه حوزه‌ای فعالیت می‌کند؟", en: "What does Electroniro do?" },
        answer: {
          fa: "در حوزهٔ سیستم‌های برق صنعتی و اتوماسیون؛ وب‌سایتش در electroniro.ir در دسترس است.",
          en: "Industrial electrical systems and automation; its website is at electroniro.ir.",
        },
      },
      {
        question: { fa: "برای شرکت من هم وب‌سایت شرکتی ساخته می‌شود؟", en: "Can a corporate website be built for my company?" },
        answer: {
          fa: "بله؛ طراحی و توسعهٔ وب‌سایت شرکتی جزو خدمات توسعهٔ وب و طراحی UI/UX است. از فرم «دریافت خدمت» درخواست ثبت کنید.",
          en: "Yes — corporate website design and development is part of the web development and UI/UX services. Submit a service request.",
        },
      },
      {
        question: { fa: "وب‌سایت شرکتی معمولاً شامل چه بخش‌هایی است؟", en: "What sections does a corporate website usually include?" },
        answer: {
          fa: "معرفی شرکت و خدمات، نمونه‌کارها یا پروژه‌ها، راه‌های تماس و درخواست مشاوره. ساختار دقیق بر اساس نیاز و محتوای هر شرکت طراحی می‌شود.",
          en: "Company and services overview, projects or portfolio, contact routes and consultation requests. The exact structure is designed around each company's content and needs.",
        },
      },
      {
        question: { fa: "ساخت وب‌سایت شرکتی چقدر طول می‌کشد؟", en: "How long does a corporate website take?" },
        answer: {
          fa: "به حجم محتوا و امکانات بستگی دارد؛ پس از بررسی نیازها و آماده بودن محتوا، زمان‌بندی مشخص اعلام می‌شود.",
          en: "It depends on content volume and features; a concrete timeline is given after the requirements review and content readiness check.",
        },
      },
      {
        question: { fa: "آیا وب‌سایت دوزبانه هم ساخته می‌شود؟", en: "Can the website be bilingual?" },
        answer: {
          fa: "بله؛ سایت‌های پارسی/انگلیسی با پشتیبانی RTL و LTR قابل ساخت‌اند — همین سایت نمونهٔ آن است.",
          en: "Yes — Persian/English sites with RTL and LTR support can be built; this very site is an example.",
        },
      },
    ],
  },
  {
    slug: "akahareb",
    title: { fa: "آکا حارب (Akahareb)", en: "Akahareb" },
    type: { fa: "هنرمند / وب‌سایت موسیقی", en: "Artist / Music Website" },
    tech: ["Next.js", "TypeScript", "UI Design"],
    link: "https://www.akahareb.ir/",
    image: "/images/hareb.png",
    summary: {
      fa: "تجربهٔ دیجیتال سینمایی برای معرفی موسیقی، ویدیوها، آثار بصری و هویت هنری HAREB.",
      en: "A cinematic digital experience presenting HAREB's music, videos, visual work and artistic identity.",
    },
    whatItIs: {
      fa: "آکا حارب وب‌سایت رسمی هنرمند HAREB است؛ یک تجربهٔ دیجیتال سینمایی که موسیقی، ویدیوها، آثار بصری و هویت هنری او را در یک بستر واحد ارائه می‌کند و با Next.js و TypeScript ساخته شده است.",
      en: "Akahareb is the official website of the artist HAREB — a cinematic digital experience presenting his music, videos, visual work and artistic identity in one place, built with Next.js and TypeScript.",
    },
    whoFor: {
      fa: "برای هنرمندان و موزیسین‌هایی که می‌خواهند آثار و هویت بصری‌شان را در یک وب‌سایت اختصاصی و اثرگذار ارائه کنند.",
      en: "For artists and musicians who want to present their work and visual identity through a dedicated, impactful website.",
    },
    capabilities: [
      { fa: "ارائهٔ موسیقی، ویدیو و آثار بصری در یک تجربهٔ یکپارچه", en: "Music, videos and visual work in one unified experience" },
      { fa: "طراحی سینمایی متناسب با هویت هنری", en: "Cinematic design matched to the artistic identity" },
      // TODO_MEHRDAD: confirm site features (player, releases, booking/contact).
    ],
    commercialNote: null,
    faqs: [
      {
        question: { fa: "وب‌سایت هنرمند چه مزیتی نسبت به شبکه‌های اجتماعی دارد؟", en: "Why does an artist need a website beyond social media?" },
        answer: {
          fa: "وب‌سایت خانهٔ رسمی هنرمند است: آثار، ویدیوها و راه‌های تماس در یک آدرس ثابت و قابل جستجو قرار می‌گیرند و کنترل کامل ارائه دست خود هنرمند است.",
          en: "A website is the artist's official home: works, videos and contact routes live at one stable, searchable address with full creative control.",
        },
      },
      {
        question: { fa: "برای من هم سایت هنری ساخته می‌شود؟", en: "Can an artist website be built for me?" },
        answer: {
          fa: "بله؛ از فرم «دریافت خدمت» درخواست ثبت کنید و سبک و آثارتان را معرفی کنید تا پیشنهاد طراحی متناسب ارائه شود.",
          en: "Yes — submit a service request introducing your style and work to receive a tailored design proposal.",
        },
      },
      {
        question: { fa: "سایت هنرمند شامل چه بخش‌هایی می‌شود؟", en: "What sections does an artist site include?" },
        answer: {
          fa: "معرفی هنرمند، آثار و انتشارها، ویدیوها، گالری بصری و راه تماس یا رزرو اجرا؛ ساختار دقیق بر اساس نیاز هر هنرمند طراحی می‌شود.",
          en: "Artist introduction, works and releases, videos, visual gallery and contact/booking routes; the exact structure is designed per artist.",
        },
      },
      {
        question: { fa: "طراحی سایت هنری چقدر طول می‌کشد؟", en: "How long does an artist website take?" },
        answer: {
          fa: "به حجم محتوا (آثار، ویدیو، عکس) و پیچیدگی طراحی بستگی دارد؛ پس از بررسی، زمان‌بندی اعلام می‌شود.",
          en: "It depends on content volume (works, videos, photos) and design complexity; a timeline follows the review.",
        },
      },
      {
        question: { fa: "آیا سایت با موبایل هم سازگار است؟", en: "Is the site mobile-friendly?" },
        answer: {
          fa: "بله؛ همهٔ سایت‌ها به‌صورت واکنش‌گرا (Responsive) و موبایل‌محور ساخته می‌شوند.",
          en: "Yes — all sites are built responsive and mobile-first.",
        },
      },
    ],
  },
  {
    slug: "akatizz",
    title: { fa: "آکا تیز (Akatizz)", en: "Akatizz" },
    type: { fa: "هنرمند / وب‌سایت موسیقی", en: "Artist / Music Website" },
    tech: ["Next.js", "TypeScript", "UI Design"],
    link: "https://www.akatizz.ir/",
    image: "/images/tizz.png",
    summary: {
      fa: "وب‌سایت هنری مدرن و دارک با محوریت موسیقی Trap، هویت بصری و دنیای خلاقانهٔ TIZZ.",
      en: "A dark and modern artist website built around TIZZ's trap music, visual identity and creative world.",
    },
    whatItIs: {
      fa: "آکا تیز وب‌سایت هنرمند TIZZ است؛ سایتی مدرن و دارک که حول موسیقی Trap، هویت بصری و دنیای خلاقانهٔ او طراحی شده و با Next.js و TypeScript ساخته شده است.",
      en: "Akatizz is the website of the artist TIZZ — a dark, modern site designed around his trap music, visual identity and creative world, built with Next.js and TypeScript.",
    },
    whoFor: {
      fa: "برای موزیسین‌ها و هنرمندانی که هویت بصری قوی دارند و می‌خواهند دنیای خلاقانه‌شان را در یک وب‌سایت اختصاصی نشان دهند.",
      en: "For musicians and artists with a strong visual identity who want to showcase their creative world on a dedicated website.",
    },
    capabilities: [
      { fa: "طراحی دارک و مدرن هم‌راستا با هویت بصری هنرمند", en: "Dark, modern design aligned with the artist's visual identity" },
      { fa: "ارائهٔ موسیقی و آثار در یک بستر اختصاصی", en: "Music and works presented on a dedicated platform" },
      // TODO_MEHRDAD: confirm Akatizz site features (player, releases, merch, booking).
    ],
    commercialNote: null,
    faqs: [
      {
        question: { fa: "آکا تیز چیست؟", en: "What is Akatizz?" },
        answer: {
          fa: "وب‌سایت رسمی هنرمند TIZZ با محوریت موسیقی Trap و هویت بصری اوست؛ در akatizz.ir در دسترس است.",
          en: "The official website of the artist TIZZ, centered on his trap music and visual identity; live at akatizz.ir.",
        },
      },
      {
        question: { fa: "طراحی سایت هنری بر چه اساسی انجام می‌شود؟", en: "What guides an artist site's design?" },
        answer: {
          fa: "هویت بصری و سبک هنرمند مبنای طراحی است؛ رنگ، تایپوگرافی و چیدمان از دنیای خلاقانهٔ خود هنرمند گرفته می‌شود، نه از قالب آماده.",
          en: "The artist's visual identity and style drive the design; color, typography and layout come from the artist's own creative world, not a template.",
        },
      },
      {
        question: { fa: "برای سفارش سایت هنری چه اطلاعاتی لازم است؟", en: "What do I need to provide to order an artist site?" },
        answer: {
          fa: "لینک آثار و شبکه‌های اجتماعی، عکس‌ها و ویدیوهای منتخب و توضیح کوتاهی از سبک و هدف سایت. از فرم «دریافت خدمت» شروع کنید.",
          en: "Links to your work and socials, selected photos and videos, and a short note on your style and goals. Start with the service-request form.",
        },
      },
      {
        question: { fa: "آیا امکان فروش یا رزرو در سایت هنری هست؟", en: "Can an artist site include sales or booking?" },
        answer: {
          fa: "بسته به نیاز، بخش تماس و رزرو اجرا یا فروش محصولات قابل افزودن است؛ دامنهٔ دقیق در مرحلهٔ بررسی مشخص می‌شود.",
          en: "Depending on needs, contact/booking sections or product sales can be added; the exact scope is set during review.",
        },
      },
      {
        question: { fa: "هزینهٔ سایت هنری چقدر است؟", en: "How much does an artist website cost?" },
        answer: {
          fa: "به پیچیدگی طراحی و حجم محتوا بستگی دارد؛ پس از ثبت درخواست و بررسی آثار، برآورد شفاف ارائه می‌شود.",
          en: "It depends on design complexity and content volume; a transparent estimate follows your request and work review.",
        },
      },
    ],
  },
  {
    slug: "amin-auto",
    title: { fa: "امین اتو (Amin Auto)", en: "Amin Auto" },
    type: { fa: "خودرو / وب‌سایت تجاری", en: "Automotive / Business Website" },
    tech: ["Next.js", "TypeScript", "UI Design"],
    link: "https://www.aminauto.ir/",
    image: "/images/aminauto.png",
    summary: {
      fa: "وب‌سایت حرفه‌ای حوزهٔ خودرو با تمرکز بر عیب‌یابی، تعمیر و سرویس خودرو.",
      en: "A professional automotive website focused on vehicle diagnostics, repair and servicing.",
    },
    whatItIs: {
      fa: "امین اتو وب‌سایت یک کسب‌وکار خودرویی است که خدمات عیب‌یابی، تعمیر و سرویس خودرو را معرفی می‌کند و با Next.js و TypeScript و طراحی اختصاصی ساخته شده است.",
      en: "Amin Auto is the website of an automotive business presenting vehicle diagnostics, repair and servicing, built with Next.js, TypeScript and custom design.",
    },
    whoFor: {
      fa: "برای تعمیرگاه‌ها و کسب‌وکارهای خدماتی خودرو که می‌خواهند خدماتشان را حرفه‌ای معرفی کنند و مشتری آنلاین بگیرند.",
      en: "For auto repair shops and automotive service businesses that want to present their services professionally and attract online customers.",
    },
    capabilities: [
      { fa: "معرفی خدمات عیب‌یابی، تعمیر و سرویس", en: "Presenting diagnostics, repair and servicing" },
      { fa: "طراحی حرفه‌ای متناسب با کسب‌وکار خدماتی", en: "Professional design for a service business" },
      // TODO_MEHRDAD: confirm Amin Auto site features (booking, pricing, location/hours).
    ],
    commercialNote: null,
    faqs: [
      {
        question: { fa: "امین اتو چه خدماتی ارائه می‌دهد؟", en: "What services does Amin Auto offer?" },
        answer: {
          fa: "عیب‌یابی، تعمیر و سرویس خودرو؛ جزئیات کامل در aminauto.ir آمده است.",
          en: "Vehicle diagnostics, repair and servicing; full details are at aminauto.ir.",
        },
      },
      {
        question: { fa: "برای تعمیرگاه من هم سایت ساخته می‌شود؟", en: "Can a website be built for my repair shop?" },
        answer: {
          fa: "بله؛ وب‌سایت کسب‌وکار خدماتی جزو خدمات توسعهٔ وب است. از فرم «دریافت خدمت» درخواست ثبت کنید.",
          en: "Yes — service-business websites are part of the web development service. Submit a service request.",
        },
      },
      {
        question: { fa: "سایت تعمیرگاه چه بخش‌هایی دارد؟", en: "What sections does a repair-shop site have?" },
        answer: {
          fa: "معرفی خدمات و تخصص‌ها، راه‌های تماس و آدرس، و در صورت نیاز رزرو آنلاین نوبت؛ ساختار بر اساس نیاز کسب‌وکار طراحی می‌شود.",
          en: "Services and specialties, contact details and location, and online appointment booking if needed; structure follows the business's needs.",
        },
      },
      {
        question: { fa: "آیا سایت در جستجوی گوگل دیده می‌شود؟", en: "Will the site show up on Google?" },
        answer: {
          fa: "سایت‌ها با ساختار سئوپسند (متادیتا، سرعت، دادهٔ ساخت‌یافته) ساخته می‌شوند تا شانس دیده‌شدن در جستجو بالا برود؛ رتبهٔ مشخصی تضمین نمی‌شود.",
          en: "Sites are built SEO-friendly (metadata, speed, structured data) to improve search visibility; no specific ranking is guaranteed.",
        },
      },
      {
        question: { fa: "ساخت سایت خدماتی چقدر طول می‌کشد؟", en: "How long does a service-business site take?" },
        answer: {
          fa: "به تعداد خدمات و آماده بودن محتوا (متن و عکس) بستگی دارد؛ زمان‌بندی دقیق پس از بررسی اعلام می‌شود.",
          en: "It depends on the number of services and content readiness (text and photos); an exact timeline follows the review.",
        },
      },
    ],
  },
  {
    slug: "omid-damghani",
    title: { fa: "امید دامغانی (Omid Damghani)", en: "Omid Damghani" },
    type: { fa: "عکاسی / پورتفولیو", en: "Photography / Portfolio" },
    tech: ["Next.js", "TypeScript", "UI Design"],
    link: "https://www.omiddamghani.ir/",
    image: "/images/omiddamghani.png",
    summary: {
      fa: "پورتفولیوی بصری عکاسی با تمرکز بر فضا، روایت و خلق تصاویر ماندگار.",
      en: "A visual photography portfolio focused on atmosphere, storytelling and memorable imagery.",
    },
    whatItIs: {
      fa: "وب‌سایت امید دامغانی یک پورتفولیوی عکاسی است که بر فضا، روایت تصویری و ارائهٔ ماندگار عکس‌ها تمرکز دارد و با Next.js و TypeScript ساخته شده است.",
      en: "Omid Damghani's website is a photography portfolio focused on atmosphere, visual storytelling and memorable presentation of photographs, built with Next.js and TypeScript.",
    },
    whoFor: {
      fa: "برای عکاسان و هنرمندان بصری که می‌خواهند آثارشان را در یک گالری آنلاین حرفه‌ای و سریع ارائه کنند.",
      en: "For photographers and visual artists who want to present their work in a professional, fast online gallery.",
    },
    capabilities: [
      { fa: "گالری بصری با تمرکز بر روایت و فضا", en: "Visual gallery focused on storytelling and atmosphere" },
      { fa: "ارائهٔ سریع و واکنش‌گرا روی همهٔ دستگاه‌ها", en: "Fast, responsive presentation on all devices" },
      // TODO_MEHRDAD: confirm portfolio features (collections, booking, print sales).
    ],
    commercialNote: null,
    faqs: [
      {
        question: { fa: "پورتفولیوی عکاسی چه تفاوتی با اینستاگرام دارد؟", en: "How is a photography portfolio different from Instagram?" },
        answer: {
          fa: "در پورتفولیوی اختصاصی، ترتیب و روایت آثار دست خود عکاس است، عکس‌ها با کیفیت کامل نمایش داده می‌شوند و سایت در گوگل با نام عکاس پیدا می‌شود.",
          en: "In a dedicated portfolio, the photographer controls sequencing and storytelling, images display at full quality, and the site is findable on Google under the photographer's name.",
        },
      },
      {
        question: { fa: "برای من هم پورتفولیو ساخته می‌شود؟", en: "Can a portfolio be built for me?" },
        answer: {
          fa: "بله؛ از فرم «دریافت خدمت» درخواست ثبت کنید و نمونهٔ آثارتان را معرفی کنید.",
          en: "Yes — submit a service request and introduce samples of your work.",
        },
      },
      {
        question: { fa: "آیا امکان رزرو عکاسی در سایت هست؟", en: "Can the site include photography booking?" },
        answer: {
          fa: "بخش تماس و درخواست رزرو قابل افزودن است؛ دامنهٔ دقیق بر اساس نیاز شما مشخص می‌شود.",
          en: "A contact and booking-request section can be added; exact scope follows your needs.",
        },
      },
      {
        question: { fa: "عکس‌ها با چه کیفیتی نمایش داده می‌شوند؟", en: "At what quality are photos displayed?" },
        answer: {
          fa: "تصاویر برای وب بهینه‌سازی می‌شوند تا هم کیفیت بصری حفظ شود و هم سرعت بارگذاری بالا بماند؛ نمایش واکنش‌گرا روی موبایل و دسکتاپ تضمین می‌شود.",
          en: "Images are optimized for the web to preserve visual quality while keeping load times fast, with responsive display on mobile and desktop.",
        },
      },
      {
        question: { fa: "هزینهٔ پورتفولیوی عکاسی چقدر است؟", en: "How much does a photography portfolio cost?" },
        answer: {
          fa: "به تعداد مجموعه‌ها و پیچیدگی گالری بستگی دارد؛ پس از بررسی آثار، برآورد اعلام می‌شود.",
          en: "It depends on the number of collections and gallery complexity; an estimate follows the work review.",
        },
      },
    ],
  },
  {
    slug: "railsync",
    title: { fa: "ریل‌سینک (RailSync)", en: "RailSync" },
    type: { fa: "راه‌آهن / افزونه کروم", en: "Railway / Chrome Extension" },
    tech: ["JavaScript", "Chrome Extension"],
    link: "https://railsync.ir",
    image: "/images/railsync.png",
    summary: {
      fa: "افزونهٔ کروم برای ساده‌تر کردن فرایند استفاده از سامانهٔ رجا و رزرو بلیت قطار.",
      en: "A Chrome extension designed to simplify the Raja railway booking experience.",
    },
    whatItIs: {
      fa: "RailSync یک افزونهٔ مرورگر کروم است که با JavaScript ساخته شده تا فرایند استفاده از سامانهٔ رجا و رزرو بلیت قطار را ساده‌تر کند. محصول در مرحلهٔ تست مشتری قرار دارد و اطلاعات تکمیلی در railsync.ir منتشر می‌شود.",
      en: "RailSync is a Chrome browser extension built with JavaScript to simplify using the Raja railway system and booking train tickets. The product is currently in customer testing, with more information at railsync.ir.",
    },
    whoFor: {
      fa: "برای مسافرانی که با سامانهٔ رجا بلیت قطار رزرو می‌کنند و می‌خواهند فرایند رزرو برایشان ساده‌تر و سریع‌تر شود.",
      en: "For travelers who book train tickets through the Raja system and want the booking process to be simpler and faster.",
    },
    capabilities: [
      { fa: "ساده‌سازی فرایند رزرو در سامانهٔ رجا", en: "Simplifying the Raja booking process" },
      { fa: "افزونهٔ سبک کروم با JavaScript", en: "Lightweight Chrome extension in JavaScript" },
      // TODO_MEHRDAD: list RailSync's concrete features (what exactly it
      // automates/simplifies), supported browsers, and install route.
    ],
    commercialNote: {
      fa: "RailSync در مرحلهٔ تست مشتری است؛ شرایط عرضه و قیمت نهایی هنوز اعلام نشده است. برای اطلاع از عرضه یا شرکت در تست، از فرم «دریافت خدمت» پیام بفرستید.",
      en: "RailSync is in customer testing; release terms and final pricing are not yet announced. To be notified or join testing, send a message via the service-request form.",
    },
    // TODO_MEHRDAD: RailSync pricing, release status/date, Chrome Web Store
    // link, and support terms.
    faqs: [
      {
        question: { fa: "RailSync دقیقاً چه کاری انجام می‌دهد؟", en: "What exactly does RailSync do?" },
        answer: {
          fa: "RailSync فرایند استفاده از سامانهٔ رجا و رزرو بلیت قطار را در مرورگر کروم ساده‌تر می‌کند. جزئیات قابلیت‌ها در railsync.ir منتشر می‌شود.",
          en: "RailSync simplifies using the Raja system and booking train tickets in Chrome. Feature details are published at railsync.ir.",
        },
      },
      {
        question: { fa: "RailSync الان قابل استفاده است؟", en: "Is RailSync available now?" },
        answer: {
          fa: "محصول در مرحلهٔ تست مشتری قرار دارد و عرضهٔ عمومی آن هنوز اعلام نشده است. برای اطلاع از زمان عرضه، از فرم «دریافت خدمت» پیام بفرستید.",
          en: "The product is in customer testing and general release has not been announced yet. Use the service-request form to be notified.",
        },
      },
      {
        question: { fa: "قیمت RailSync چقدر است؟", en: "How much does RailSync cost?" },
        answer: {
          fa: "قیمت نهایی هنوز اعلام نشده است؛ پس از پایان تست مشتری، شرایط عرضه در railsync.ir منتشر می‌شود.",
          en: "Final pricing has not been announced; release terms will be published at railsync.ir after customer testing.",
        },
      },
      {
        question: { fa: "روی چه مرورگرهایی کار می‌کند؟", en: "Which browsers does it support?" },
        answer: {
          fa: "RailSync به‌عنوان افزونهٔ کروم ساخته شده است؛ پشتیبانی از مرورگرهای دیگر در صورت عرضه اعلام می‌شود.",
          en: "RailSync is built as a Chrome extension; support for other browsers will be announced if added.",
        },
        // TODO_MEHRDAD: confirm Edge/other Chromium support.
      },
      {
        question: { fa: "آیا اطلاعات حساب رجا من در افزونه ذخیره می‌شود؟", en: "Does the extension store my Raja account data?" },
        answer: {
          fa: "سیاست حریم خصوصی و نحوهٔ کار با داده‌ها پیش از عرضهٔ عمومی به‌صورت شفاف در railsync.ir منتشر می‌شود؛ برای پرسش دقیق، از فرم «دریافت خدمت» پیام بفرستید.",
          en: "The privacy policy and data handling will be published transparently at railsync.ir before general release; for specific questions, use the service-request form.",
        },
        // TODO_MEHRDAD: confirm RailSync data/privacy behavior for a precise answer.
      },
      {
        question: { fa: "افزونهٔ کروم مشابهی برای کسب‌وکار من ساخته می‌شود؟", en: "Can a similar Chrome extension be built for my business?" },
        answer: {
          fa: "بله؛ توسعهٔ افزونهٔ کروم و ابزارهای اتوماسیون مرورگر جزو خدمات محصولات دیجیتال و اتوماسیون است. درخواستتان را ثبت کنید.",
          en: "Yes — Chrome extension and browser-automation development is part of the digital products and automation services. Submit your request.",
        },
      },
    ],
  },
  {
    slug: "response",
    title: { fa: "پاسخگوی هوشمند response", en: "response — Smart Support Responder" },
    type: { fa: "نرم‌افزار پشتیبانی / پاسخگوی هوشمند", en: "Support Software / Smart Responder" },
    tech: ["Cloudflare Workers", "D1", "Workers AI"],
    // NOTE: tech stack per product facts (Worker + D1 + Workers AI grounded layer).
    link: "https://response.krntcoin.workers.dev",
    image: "/images/response.png",
    // TODO_MEHRDAD: add a response cover image at /images/response.png in the repo.
    summary: {
      fa: "پاسخگوی هوشمند مبتنی بر پایگاه دانش شما؛ پاسخ پرسش‌های مشتریان در سایت و کانال‌های پیام‌رسان، بدون نیاز به تیم پشتیبانی ۲۴ ساعته.",
      en: "A smart responder powered by your own knowledge base, answering customer questions on your site and messaging channels without a 24/7 support team.",
    },
    whatItIs: {
      fa: "response یک نرم‌افزار پاسخگوی هوشمند است که بر اساس پایگاه دانش کسب‌وکار شما به پرسش‌های مشتریان پاسخ می‌دهد؛ در ویجت سایت و کانال‌هایی مثل تلگرام، بله، واتس‌اپ و اینستاگرام. موتور پاسخ‌دهی روی Cloudflare Workers و D1 اجرا می‌شود و لایهٔ هوش مصنوعی آن فقط بر اساس پایگاه دانش خودتان پاسخ می‌دهد. دموی زنده در response.krntcoin.workers.dev در دسترس است.",
      en: "response is smart responder software that answers customer questions from your business's own knowledge base — in a website widget and channels such as Telegram, Bale, WhatsApp and Instagram. The answering engine runs on Cloudflare Workers and D1, and its AI layer answers only from your knowledge base. A live demo is available at response.krntcoin.workers.dev.",
    },
    whoFor: {
      fa: "برای فروشگاه‌ها و کسب‌وکارهایی که پرسش‌های تکراری مشتریان (قیمت، ارسال، ضمانت، نحوهٔ خرید) وقت تیمشان را می‌گیرد و می‌خواهند پاسخ فوری و یکدست در همهٔ کانال‌ها بدهند.",
      en: "For stores and businesses whose teams spend time on repetitive customer questions (price, shipping, warranty, how to buy) and want instant, consistent answers across channels.",
    },
    capabilities: [
      { fa: "پاسخ بر اساس پایگاه دانش خود کسب‌وکار (بدون پاسخ ساختگی خارج از دانش شما)", en: "Answers grounded in your own knowledge base (no made-up answers beyond it)" },
      { fa: "ویجت سایت + کانال‌های تلگرام، بله، واتس‌اپ، اینستاگرام و وب‌هوک", en: "Website widget plus Telegram, Bale, WhatsApp, Instagram and webhook channels" },
      { fa: "راهنمای خرید: پیشنهاد محصول مرتبط و راهنمای تسویه در گفتگو", en: "Purchase guidance: related-product recommendations and checkout help inside the chat" },
      { fa: "پنل مدیریت برای ویرایش پایگاه دانش و مشاهدهٔ گفتگوها", en: "Admin panel for editing the knowledge base and reviewing conversations" },
      { fa: "اجرا روی زیرساخت Cloudflare (Workers + D1) بدون سرور اختصاصی", en: "Runs on Cloudflare infrastructure (Workers + D1) with no dedicated server" },
    ],
    commercialNote: {
      fa: "سورس response با قیمت ۱۴۹ دلار در BlockBazar عرضه می‌شود. در فروشگاه مهرداد سیفی، پلن B (سورس + نصب و راه‌اندازی) با قیمت ۲۴۹ دلار و پلن C (سورس + نصب + یک سال پشتیبانی) با قیمت ۳۹۹ دلار عرضه می‌شود؛ نرخ نهایی تومانی پلن‌ها (پیشنهادی: ۱۲٫۹ و ۱۹٫۹ میلیون تومان) پس از تأیید نهایی اعلام می‌شود.",
      en: "The response source sells for $149 on BlockBazar. At Mehrdad Seifi's store, Plan B (source + installation) is $249 and Plan C (source + installation + one year of support) is $399; final Toman rates (proposed: 12.9M and 19.9M Toman) will be announced once confirmed.",
    },
    // TODO_MEHRDAD: confirm final Toman rates for Plans B/C, what installation
    // includes, support SLA/response times, and payment methods.
    faqs: [
      {
        question: { fa: "response چطور به مشتریان پاسخ می‌دهد؟", en: "How does response answer customers?" },
        answer: {
          fa: "پاسخ‌ها بر اساس پایگاه دانشی است که خودتان تعریف می‌کنید (پرسش‌های متداول، توضیحات محصول، شرایط فروش). لایهٔ هوش مصنوعی فقط از همان دانش پاسخ می‌سازد و خارج از آن پاسخ ساختگی نمی‌دهد.",
          en: "Answers come from a knowledge base you define (FAQs, product details, sales terms). The AI layer builds answers only from that knowledge and does not invent answers beyond it.",
        },
      },
      {
        question: { fa: "در چه کانال‌هایی کار می‌کند؟", en: "Which channels does it work on?" },
        answer: {
          fa: "ویجت سایت، تلگرام، بله، واتس‌اپ، اینستاگرام، مسنجر و وب‌هوک. فعال‌سازی هر کانال به دسترسی‌های همان پلتفرم بستگی دارد.",
          en: "Website widget, Telegram, Bale, WhatsApp, Instagram, Messenger and webhooks. Each channel's activation depends on that platform's access requirements.",
        },
      },
      {
        question: { fa: "تفاوت پلن B و C چیست؟", en: "What is the difference between Plans B and C?" },
        answer: {
          fa: "پلن B شامل سورس به‌همراه نصب و راه‌اندازی است (۲۴۹ دلار). پلن C علاوه بر نصب، یک سال پشتیبانی هم دارد (۳۹۹ دلار). سورس به‌تنهایی ۱۴۹ دلار در BlockBazar عرضه می‌شود.",
          en: "Plan B includes the source plus installation and setup ($249). Plan C adds one year of support on top of installation ($399). The source alone is $149 on BlockBazar.",
        },
      },
      {
        question: { fa: "قیمت تومانی پلن‌ها چقدر است؟", en: "What are the Toman prices?" },
        answer: {
          fa: "نرخ پیشنهادی پلن B برابر ۱۲٫۹ میلیون و پلن C برابر ۱۹٫۹ میلیون تومان است؛ نرخ نهایی پس از تأیید، در فروشگاه و همین صفحه اعلام می‌شود. برای ثبت سفارش با نرخ روز، درخواست خدمت ثبت کنید.",
          en: "Proposed rates are 12.9M Toman for Plan B and 19.9M Toman for Plan C; final rates will be announced on the store and this page once confirmed. Submit a service request to order at the current rate.",
        },
      },
      {
        question: { fa: "نصب و راه‌اندازی شامل چه کارهایی است؟", en: "What does installation include?" },
        answer: {
          fa: "استقرار روی زیرساخت Cloudflare، اتصال دامنه و کانال‌های انتخابی و وارد کردن پایگاه دانش اولیه. دامنهٔ دقیق نصب پیش از شروع، در پیش‌فاکتور شفاف مشخص می‌شود.",
          en: "Deployment on Cloudflare infrastructure, connecting your domain and chosen channels, and loading the initial knowledge base. The exact installation scope is specified transparently before work starts.",
        },
        // TODO_MEHRDAD: confirm exact installation scope (KB authoring help?
        // channel setup count? training?).
      },
      {
        question: { fa: "برای اجرای response به سرور نیاز دارم؟", en: "Do I need a server to run response?" },
        answer: {
          fa: "خیر؛ response روی Cloudflare Workers و D1 اجرا می‌شود و به سرور اختصاصی نیاز ندارد. دموی زنده را در response.krntcoin.workers.dev ببینید.",
          en: "No — response runs on Cloudflare Workers and D1 and needs no dedicated server. See the live demo at response.krntcoin.workers.dev.",
        },
      },
      {
        question: { fa: "پشتیبانی پلن C چه چیزی را پوشش می‌دهد؟", en: "What does Plan C support cover?" },
        answer: {
          fa: "پشتیبانی یک‌ساله برای رفع اشکال و راهنمایی استفاده از محصول است؛ شرایط دقیق و زمان پاسخ‌گویی در قرارداد پشتیبانی مشخص می‌شود. برای جزئیات، درخواست خدمت ثبت کنید.",
          en: "One year of support for troubleshooting and usage guidance; exact terms and response times are specified in the support agreement. Submit a service request for details.",
        },
        // TODO_MEHRDAD: define Plan C support scope + response-time SLA.
      },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

// ─────────────────────────────────────────────────────────────────────────────
// SITE FAQ — shown on /faq and used for FAQPage JSON-LD.
// Timelines are deliberately honest-generic: real estimates follow a review.
// ─────────────────────────────────────────────────────────────────────────────

export const siteFaqs: FaqItem[] = [
  {
    question: { fa: "چطور یک پروژه را شروع کنم؟", en: "How do I start a project?" },
    answer: {
      fa: "از فرم «دریافت خدمت» در همین سایت درخواست ثبت کنید: نوع خدمت، توضیح نیاز و راه تماس را بنویسید. پس از بررسی، برآورد هزینه و زمان و مراحل کار اعلام می‌شود. برای پرسش سریع هم می‌توانید در تلگرام (@Mehrdadseifii) یا ایمیل info@mehrdadseif.ir پیام بدهید.",
      en: "Submit the service-request form on this site: choose a service type, describe your needs and leave a contact route. After review you receive a cost estimate, timeline and work stages. For quick questions, message on Telegram (@Mehrdadseifii) or email info@mehrdadseif.ir.",
    },
  },
  {
    question: { fa: "چه خدماتی ارائه می‌دهید؟", en: "What services do you offer?" },
    answer: {
      fa: "توسعهٔ وب (Next.js و React)، طراحی UI/UX، ساخت محصولات دیجیتال (از جمله فروشگاه اینترنتی)، بلاکچین و Web3 (قرارداد هوشمند، توکن، DEX)، هوش مصنوعی و اتوماسیون، و مشاورهٔ فنی.",
      en: "Web development (Next.js and React), UI/UX design, digital products (including e-commerce stores), blockchain and Web3 (smart contracts, tokens, DEXs), AI and automation, and technical consulting.",
    },
  },
  {
    question: { fa: "فرایند انجام پروژه چطور است؟", en: "What is the project process?" },
    answer: {
      fa: "۱) ثبت درخواست و بررسی نیازها؛ ۲) اعلام برآورد هزینه، زمان و دامنهٔ کار؛ ۳) طراحی و توسعه با گزارش پیشرفت؛ ۴) تست و بازبینی با شما؛ ۵) تحویل و راه‌اندازی. جزئیات هر مرحله پیش از شروع شفاف توافق می‌شود.",
      en: "1) Service request and needs review; 2) cost, timeline and scope estimate; 3) design and development with progress updates; 4) testing and review with you; 5) delivery and launch. Each stage is agreed transparently before work starts.",
    },
  },
  {
    question: { fa: "یک پروژه معمولاً چقدر طول می‌کشد؟", en: "How long does a project usually take?" },
    answer: {
      fa: "به دامنهٔ کار بستگی دارد: یک وب‌سایت شرکتی با محتوای آماده سریع‌تر از یک پلتفرم Web3 چندبخشی تحویل می‌شود. زمان‌بندی دقیق پس از بررسی نیازها و پیش از شروع پروژه اعلام می‌شود؛ برای برآورد پروژهٔ خودتان درخواست ثبت کنید.",
      en: "It depends on scope: a corporate website with ready content ships faster than a multi-part Web3 platform. An exact timeline is given after the needs review and before the project starts; submit a request for your own estimate.",
    },
    // TODO_MEHRDAD: add typical timeline ranges per service if you want more
    // specific answers (e.g., corporate site X–Y weeks).
  },
  {
    question: { fa: "هزینهٔ پروژه چطور محاسبه می‌شود؟", en: "How is project cost calculated?" },
    answer: {
      fa: "بر اساس دامنهٔ کار: تعداد صفحات یا قابلیت‌ها، پیچیدگی طراحی، یکپارچه‌سازی‌ها (پرداخت، بلاکچین، هوش مصنوعی) و زمان توسعه. پس از ثبت درخواست، برآورد شفاف و بدون هزینهٔ پنهان ارائه می‌شود.",
      en: "Based on scope: number of pages or features, design complexity, integrations (payments, blockchain, AI) and development time. After your request, you receive a transparent estimate with no hidden costs.",
    },
  },
  {
    question: { fa: "آیا پروژهٔ بلاکچین و قرارداد هوشمند هم انجام می‌دهید؟", en: "Do you take blockchain and smart-contract projects?" },
    answer: {
      fa: "بله؛ توسعهٔ قرارداد هوشمند Solidity، توکن BEP-20، DApp و پلتفرم DeFi/DEX روی BSC از تخصص‌های اصلی است؛ نمونه‌ها: صراف (Sarraff) و قرارداد توکن KRNT.",
      en: "Yes — Solidity smart contracts, BEP-20 tokens, DApps and DeFi/DEX platforms on BSC are core expertise; examples: Sarraff and the KRNT token contract.",
    },
  },
  {
    question: { fa: "آیا سورس آماده هم برای فروش دارید؟", en: "Do you sell ready-made source code?" },
    answer: {
      fa: "بله؛ سورس فروشگاه اینترنتی جهان امروز در store.mehrdadseif.ir در ۵ پکیج عرضه می‌شود و سورس پاسخگوی هوشمند response نیز با پلن‌های نصب و پشتیبانی در دسترس است. جزئیات هر محصول در صفحهٔ همان محصول آمده است.",
      en: "Yes — the Jahane Emrooz e-commerce source is sold at store.mehrdadseif.ir in 5 packages, and the response smart-responder source is available with installation and support plans. See each product page for details.",
    },
  },
  {
    question: { fa: "پرداخت چطور انجام می‌شود؟", en: "How does payment work?" },
    answer: {
      fa: "روش و شرایط پرداخت پیش از شروع پروژه شفاف اعلام می‌شود و پرداخت معمولاً مرحله‌ای و متناسب با پیشرفت کار است. برای خرید سورس‌های آماده، پرداخت از مسیر فروشگاه انجام می‌شود.",
      en: "Payment method and terms are stated transparently before the project starts, and payment is typically staged with progress. Ready-made sources are purchased through the store checkout.",
    },
    // TODO_MEHRDAD: confirm accepted payment methods (bank transfer, crypto,
    // gateway) and staging terms so this answer can be exact.
  },
  {
    question: { fa: "بعد از تحویل، پشتیبانی هم دارید؟", en: "Do you provide support after delivery?" },
    answer: {
      fa: "بله؛ پشتیبانی و نگهداری پس از تحویل قابل توافق است و برای محصول response پلن پشتیبانی یک‌ساله (پلن C) وجود دارد. شرایط دقیق پشتیبانی هر پروژه پیش از شروع مشخص می‌شود.",
      en: "Yes — post-delivery support and maintenance can be arranged, and response has a one-year support plan (Plan C). Exact support terms for each project are defined before work starts.",
    },
    // TODO_MEHRDAD: define standard support terms (bug-fix window, response time).
  },
  {
    question: { fa: "آیا با مشتری خارج از ایران هم کار می‌کنید؟", en: "Do you work with clients outside Iran?" },
    answer: {
      fa: "بله؛ همکاری به‌صورت ریموت انجام می‌شود و سایت‌ها و محصولات دوزبانه (پارسی/انگلیسی) ساخته می‌شوند. درخواست خود را از فرم «دریافت خدمت» ثبت کنید.",
      en: "Yes — work is done remotely, and bilingual (Persian/English) sites and products are built. Submit your request via the service-request form.",
    },
  },
  {
    question: { fa: "برای مشاورهٔ فنی هم می‌توانم درخواست بدهم؟", en: "Can I request technical consulting?" },
    answer: {
      fa: "بله؛ مشاورهٔ فنی برای استارتاپ‌ها و کسب‌وکارها (معماری سیستم، انتخاب تکنولوژی، مسیر توسعهٔ محصول Web3 یا وب) جزو خدمات است. موضوع مشاوره را در فرم درخواست بنویسید.",
      en: "Yes — technical consulting for startups and businesses (system architecture, technology choices, Web3 or web product roadmaps) is one of the services. Describe your consulting topic in the request form.",
    },
  },
  {
    question: { fa: "چطور از وضعیت درخواستم مطلع می‌شوم؟", en: "How will I hear back about my request?" },
    answer: {
      fa: "پس از ثبت فرم «دریافت خدمت»، یک کد پیگیری دریافت می‌کنید و پاسخ از راه تماسی که ثبت کرده‌اید (ایمیل، تلفن یا تلگرام) ارسال می‌شود. زمان پاسخ‌گویی به حجم درخواست‌ها بستگی دارد.",
      en: "After submitting the service-request form you receive a tracking code, and the reply is sent to the contact route you provided (email, phone or Telegram). Response time depends on request volume.",
    },
    // TODO_MEHRDAD: commit to a response-time target (e.g., within 1 business day).
  },
];

// Options for the service-request form's "service type" select:
// the six services plus every product (for product-specific requests).
export interface ServiceOption {
  value: string;
  label: BilingualText;
  group: "service" | "product";
}

export const serviceOptions: ServiceOption[] = [
  ...services.map((s) => ({ value: s.id, label: s.title, group: "service" as const })),
  ...products.map((p) => ({
    value: `product:${p.slug}`,
    label: p.title,
    group: "product" as const,
  })),
  { value: "other", label: { fa: "سایر / مطمئن نیستم", en: "Other / Not sure" }, group: "service" as const },
];

export const budgetOptions: { value: string; label: BilingualText }[] = [
  { value: "", label: { fa: "ترجیح می‌دهم نگویم", en: "Prefer not to say" } },
  { value: "under-20m", label: { fa: "زیر ۲۰ میلیون تومان", en: "Under 20M Toman" } },
  { value: "20m-50m", label: { fa: "۲۰ تا ۵۰ میلیون تومان", en: "20M–50M Toman" } },
  { value: "50m-100m", label: { fa: "۵۰ تا ۱۰۰ میلیون تومان", en: "50M–100M Toman" } },
  { value: "100m-200m", label: { fa: "۱۰۰ تا ۲۰۰ میلیون تومان", en: "100M–200M Toman" } },
  { value: "over-200m", label: { fa: "بیش از ۲۰۰ میلیون تومان", en: "Over 200M Toman" } },
  // TODO_MEHRDAD: adjust budget bands to your real project ranges.
];

export const timelineOptions: { value: string; label: BilingualText }[] = [
  { value: "", label: { fa: "انعطاف‌پذیر", en: "Flexible" } },
  { value: "asap", label: { fa: "در اسرع وقت", en: "As soon as possible" } },
  { value: "1-month", label: { fa: "حدود یک ماه", en: "About one month" } },
  { value: "2-3-months", label: { fa: "دو تا سه ماه", en: "Two to three months" } },
  { value: "planning", label: { fa: "در مرحلهٔ برنامه‌ریزی", en: "Still planning" } },
];
