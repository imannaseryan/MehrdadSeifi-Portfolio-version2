// ─────────────────────────────────────────────────────────────────────────────
// articles.ts — article content layer for mehrdadseif.ir.
// Copy to <repo>/lib/articles.ts.
//
// LIVE URL PATTERN (verified 2026-12-20): EN /articles/<slug>,
// FA /articles/fa/<slug>. This pack produces that pattern via
// app/articles/[slug] (EN) + app/articles/fa/[slug] (FA).
//
// Two kinds of content live here:
//  1. newArticles — 3 new seed articles written by this pack.
//  2. existingArticleExtensions — FAQ + CTA + internal-link retrofit blocks
//     for the 4 articles ALREADY live (the live site is ahead of the fork
//     repo). Do NOT republish those articles; merge the extension blocks
//     into the live article pages (see LAYOUT-PATCH.md §5).
//
// Rules: no invented claims/partnerships/numbers. Non-final prices are
// labelled proposed. TODO_MEHRDAD marks facts only Mehrdad can confirm.
// ─────────────────────────────────────────────────────────────────────────────

import type { BilingualText, FaqItem } from "./site-data";

export interface ArticleSection {
  heading: BilingualText;
  paragraphs: BilingualText[];
}

export interface Article {
  slug: string;
  title: BilingualText;
  description: BilingualText;
  /** Answer-first summary shown at the top of the article. */
  summary: BilingualText;
  datePublished: string; // ISO date
  readingMinutes: number;
  relatedProductSlug: string | null;
  sections: ArticleSection[];
  faqs: FaqItem[];
  cta: {
    text: BilingualText;
    /** EN href; FA pages rewrite /service-request → /fa/service-request. */
    href: string;
  };
}

/** Metadata for an article that already exists on the live site. */
export interface ExistingArticle {
  slug: string;
  hasFa: boolean;
  /** Working title derived from the slug — confirm against the live page. */
  workingTitle: BilingualText;
  // TODO_MEHRDAD: replace workingTitle with the exact live <title>/H1 and add
  // the live meta description + publish date for the articles index.
}

export const existingArticles: ExistingArticle[] = [
  {
    slug: "banks-becoming-wallets",
    hasFa: true,
    workingTitle: { fa: "بانک‌ها در حال تبدیل شدن به کیف پول‌اند", en: "Banks Are Becoming Wallets" },
  },
  {
    slug: "x402-agent-economy",
    hasFa: true,
    workingTitle: { fa: "x402 و اقتصاد ایجنت‌ها", en: "x402 and the Agent Economy" },
  },
  {
    slug: "medusa-nextjs-ecommerce",
    hasFa: true,
    workingTitle: { fa: "ساخت فروشگاه اینترنتی با Medusa و Next.js", en: "Building E-Commerce with Medusa and Next.js" },
  },
  {
    slug: "admin-key-web3-security",
    hasFa: false,
    workingTitle: { fa: "امنیت کلید ادمین در Web3", en: "Admin Key Security in Web3" },
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// EXTENSION PACKS for the 4 live articles.
// Each block = FAQ (5 Qs) + CTA + internal links to merge into the live page,
// plus the FAQPage JSON-LD the merge should add (the article pages in this
// pack show the exact JSON-LD shape). FAQ answers are written to be
// consistent with each article's topic; Mehrdad should skim-verify each
// answer against the live article body before publishing.
// ─────────────────────────────────────────────────────────────────────────────

export interface ArticleExtension {
  slug: string;
  /** FAQ block to append before the article's closing/CTA area. */
  faqs: FaqItem[];
  /** For admin-key-web3-security: FA FAQs are a proposed translation. */
  faFaqsAreProposal?: boolean;
  cta: { text: BilingualText; href: string };
  /** Internal links to weave into the article body / "related" area. */
  internalLinks: { href: string; anchor: BilingualText; note: string }[];
  /** Merge notes for whoever edits the live article. */
  mergeNotes: string[];
}

export const existingArticleExtensions: ArticleExtension[] = [
  {
    slug: "medusa-nextjs-ecommerce",
    // Live state: ~1900 words, Article + Breadcrumb JSON-LD, NO FAQ block.
    // This extension adds the FAQ block + FAQPage JSON-LD + CTA + links.
    faqs: [
      {
        question: { fa: "Medusa رایگان است؟", en: "Is Medusa free?" },
        answer: {
          fa: "خود Medusa متن‌باز است؛ هزینهٔ پروژه مربوط به توسعهٔ فرانت‌اند، یکپارچه‌سازی‌ها، طراحی و راه‌اندازی است، نه لایسنس Medusa.",
          en: "Medusa itself is open source; project cost comes from frontend development, integrations, design and launch — not a Medusa licence.",
        },
      },
      {
        question: { fa: "ساخت فروشگاه با Medusa چقدر هزینه دارد؟", en: "How much does a Medusa store cost to build?" },
        answer: {
          fa: "به نقطهٔ شروع (سورس آماده یا ساخت از صفر)، امکانات (پرداخت، تحویل دیجیتال، پنل مدیریت) و حجم سفارشی‌سازی بستگی دارد. سورس آمادهٔ فروشگاه جهان امروز در ۵ پکیج از ۱۴٫۹ تا ۱۹۹ میلیون تومان عرضه می‌شود؛ ساخت اختصاصی پس از بررسی نیازها برآورد می‌شود.",
          en: "It depends on the starting point (ready-made source or from scratch), the feature set (payments, digital delivery, admin) and customization depth. The ready-made Jahane Emrooz source comes in 5 packages from 14.9M to 199M Toman; a custom build is estimated after a needs review.",
        },
      },
      {
        question: { fa: "فروشگاه Medusa برای محصول دیجیتال مناسب است؟", en: "Is Medusa suitable for digital products?" },
        answer: {
          fa: "بله؛ فروشگاه جهان امروز (todaysworld.ir) نمونهٔ فروشگاه محصولات دیجیتال با معماری Medusa + Next.js است. تحویل دیجیتال و مدیریت سفارش در دامنهٔ پروژه تعریف می‌شود.",
          en: "Yes — Jahane Emrooz (todaysworld.ir) is a digital-products store on the Medusa + Next.js architecture. Digital delivery and order management are defined in project scope.",
        },
      },
      {
        question: { fa: "تفاوت پکیج‌های سورس جهان امروز چیست؟", en: "How do the Jahane Emrooz source packages differ?" },
        answer: {
          fa: "پکیج‌ها در پنج سطح ۱۴٫۹ تا ۱۹۹ میلیون تومان عرضه می‌شوند و جزئیات هر سطح در store.mehrdadseif.ir آمده است. برای انتخاب متناسب با نیازتان، درخواست مشاوره ثبت کنید.",
          en: "Packages span five tiers from 14.9M to 199M Toman, with details at store.mehrdadseif.ir. Request a consultation to match a tier to your needs.",
        },
        // TODO_MEHRDAD: package-by-package differences (features/support/licence).
      },
      {
        question: { fa: "آیا بعداً می‌توانم امکانات جدید به فروشگاه اضافه کنم؟", en: "Can I add features to the store later?" },
        answer: {
          fa: "بله؛ معماری ماژولار Medusa و فرانت‌اند Next.js برای توسعهٔ تدریجی طراحی شده است و هر قابلیت جدید بدون بازنویسی فروشگاه اضافه می‌شود.",
          en: "Yes — Medusa's modular architecture and the Next.js frontend are designed for gradual growth; new features are added without rewriting the store.",
        },
      },
    ],
    cta: {
      text: {
        fa: "برای برآورد ساخت فروشگاه یا خرید سورس آماده، درخواست خدمت ثبت کنید.",
        en: "Request an estimate for building a store or buying ready-made source.",
      },
      href: "/service-request?service=product:jahane-emrooz",
    },
    internalLinks: [
      {
        href: "/products/jahane-emrooz",
        anchor: { fa: "فروشگاه جهان امروز", en: "Jahane Emrooz store" },
        note: "Link from the paragraph that introduces the Jahane Emrooz example (FA: /fa/products/jahane-emrooz).",
      },
      {
        href: "/articles/response-smart-support",
        anchor: { fa: "پاسخگوی هوشمند response برای فروشگاه‌ها", en: "response smart support for stores" },
        note: "Add to a 'related reading' area — support automation for the store you just built (FA: /articles/fa/response-smart-support).",
      },
      {
        href: "/faq",
        anchor: { fa: "سوالات متداول خدمات", en: "service FAQs" },
        note: "Link near the closing paragraph for process/pricing questions (FA: /fa/faq).",
      },
    ],
    mergeNotes: [
      "Append the FAQ block after the last body section, before the closing CTA; add FAQPage JSON-LD alongside the existing Article + Breadcrumb JSON-LD.",
      "Apply the same block to the FA version (/articles/fa/medusa-nextjs-ecommerce) using the fa fields.",
      "Do not change the article slug, title or existing JSON-LD; this is an additive merge.",
    ],
  },
  {
    slug: "banks-becoming-wallets",
    faqs: [
      {
        question: { fa: "«بانک‌ها کیف پول می‌شوند» یعنی چه؟", en: "What does “banks becoming wallets” mean?" },
        answer: {
          fa: "یعنی نقش بانک از نگهداری پول در حساب‌های سنتی به سمت ارائهٔ تجربهٔ کیف پول دیجیتال می‌رود: نگهداری دارایی‌های مختلف (پول، توکن، سند دیجیتال) در یک رابط واحد و تراکنش فوری. جزئیات و استدلال کامل در متن مقاله آمده است.",
          en: "It means the bank's role shifts from holding money in traditional accounts toward a digital-wallet experience: multiple assets (money, tokens, digital documents) in one interface with instant transactions. The full argument is in the article body.",
        },
      },
      {
        question: { fa: "تفاوت کیف پول بانکی با کیف پول کریپتو چیست؟", en: "How is a bank wallet different from a crypto wallet?" },
        answer: {
          fa: "در کیف پول کریپتو، کاربر کلید خصوصی و مالکیت مستقیم دارایی را دارد؛ در مدل بانکی، نگهداری و تسویه نزد نهاد مالی است و کاربر تجربهٔ کیف پول را می‌گیرد بدون مدیریت کلید. هر مدل مزیت و ریسک خودش را دارد.",
          en: "In a crypto wallet the user holds the private keys and direct ownership; in the bank model custody and settlement stay with the financial institution while the user gets the wallet experience without key management. Each model has its own benefits and risks.",
        },
      },
      {
        question: { fa: "این تغییر برای کسب‌وکارها چه معنایی دارد؟", en: "What does this shift mean for businesses?" },
        answer: {
          fa: "کسب‌وکارها باید پرداخت و نگهداری دارایی مشتری را در محصولشان یکپارچه ببینند: کیف پول داخل محصول، پرداخت فوری و تجربهٔ یکدست. تیم‌هایی که زودتر زیرساخت کیف پول و پرداخت دیجیتال را بسازند، اصطکاک خرید مشتری را کمتر می‌کنند.",
          en: "Businesses should treat customer payments and asset holding as part of the product: in-product wallets, instant payment and a unified experience. Teams that build wallet and digital-payment infrastructure early reduce purchase friction.",
        },
      },
      {
        question: { fa: "برای ساخت محصول کیف پول یا پرداخت دیجیتال از کجا شروع کنم؟", en: "Where do I start building a wallet or digital-payment product?" },
        answer: {
          fa: "از تعریف دامنه شروع کنید: چه دارایی‌هایی نگهداری می‌شود، مدل نگهداری (custody) چیست و چه مقرراتی حاکم است. سپس معماری فنی (بک‌اند، API، یکپارچه‌سازی Web3) طراحی می‌شود. برای برآورد، از فرم «دریافت خدمت» درخواست ثبت کنید.",
          en: "Start by defining scope: which assets are held, what the custody model is, and which regulations apply. Then the technical architecture (backend, APIs, Web3 integration) is designed. Submit a service request for an estimate.",
        },
      },
      {
        question: { fa: "آیا در این حوزه پروژهٔ واقعی ساخته‌اید؟", en: "Have you built real projects in this space?" },
        answer: {
          fa: "بله؛ صراف (Sarraff) یک پلتفرم DeFi روی BSC با سواپ و مدیریت نقدینگی است و KRNT یک پلتفرم سرمایه‌گذاری Web3 است. هر دو در بخش محصولات همین سایت معرفی شده‌اند.",
          en: "Yes — Sarraff is a DeFi platform on BSC with swapping and liquidity management, and KRNT is a Web3 investment platform. Both are presented in this site's products section.",
        },
      },
    ],
    cta: {
      text: {
        fa: "برای ساخت محصول کیف پول، پرداخت دیجیتال یا پلتفرم Web3، درخواست خدمت ثبت کنید.",
        en: "Request a service for building a wallet, digital-payment or Web3 product.",
      },
      href: "/service-request?service=blockchain-web3",
    },
    internalLinks: [
      {
        href: "/products/sarraff",
        anchor: { fa: "پلتفرم صراف (Sarraff)", en: "Sarraff platform" },
        note: "Link where DeFi/wallet infrastructure is discussed (FA: /fa/products/sarraff).",
      },
      {
        href: "/articles/building-dex-bsc",
        anchor: { fa: "چطور یک DEX روی BSC ساخته می‌شود", en: "How a DEX is built on BSC" },
        note: "Related reading (FA: /articles/fa/building-dex-bsc).",
      },
      {
        href: "/articles/x402-agent-economy",
        anchor: { fa: "x402 و اقتصاد ایجنت‌ها", en: "x402 and the agent economy" },
        note: "Cross-link the two existing finance-infrastructure articles (FA: /articles/fa/x402-agent-economy).",
      },
    ],
    mergeNotes: [
      "Append FAQ block + FAQPage JSON-LD to EN and FA versions.",
      "Verify each FAQ answer against the live article's actual argument; adjust wording where the article takes a more specific position.",
    ],
  },
  {
    slug: "x402-agent-economy",
    faqs: [
      {
        question: { fa: "پروتکل x402 چیست؟", en: "What is the x402 protocol?" },
        answer: {
          fa: "x402 یک پروتکل پرداخت روی HTTP است که از کد وضعیت 402 (Payment Required) استفاده می‌کند تا سرویس‌ها بتوانند برای هر درخواست، پرداخت خرد دریافت کنند — بدون حساب کاربری و اشتراک. متن مقاله سازوکار و کاربردهایش را توضیح می‌دهد.",
          en: "x402 is a payment protocol over HTTP that uses the 402 (Payment Required) status code so services can charge per request — without accounts or subscriptions. The article explains the mechanism and its uses.",
        },
      },
      {
        question: { fa: "x402 چه ارتباطی با ایجنت‌های هوش مصنوعی دارد؟", en: "How does x402 relate to AI agents?" },
        answer: {
          fa: "ایجنت‌های هوش مصنوعی برای استفاده از APIها و سرویس‌ها به پرداخت خودکار و خرد نیاز دارند؛ x402 همین لایهٔ پرداخت ماشین‌به‌ماشین را فراهم می‌کند تا ایجنت بدون دخالت انسان، هزینهٔ هر فراخوانی را بپردازد.",
          en: "AI agents need automated micropayments to consume APIs and services; x402 provides that machine-to-machine payment layer so an agent can pay per call without human involvement.",
        },
      },
      {
        question: { fa: "پرداخت در x402 با چه چیزی انجام می‌شود؟", en: "What is used for payment in x402?" },
        answer: {
          fa: "پرداخت‌ها معمولاً با استیبل‌کوین روی شبکه‌های بلاکچینی انجام می‌شوند تا تسویه فوری و بدون واسطه باشد. جزئیات شبکه‌ها و دارایی‌های پشتیبانی‌شده در متن مقاله آمده است.",
          en: "Payments are typically made with stablecoins on blockchain networks for instant, intermediary-free settlement. Supported networks and assets are detailed in the article body.",
        },
        // TODO_MEHRDAD: align this answer with the exact networks/assets the
        // live article discusses.
      },
      {
        question: { fa: "آیا می‌توانم API خودم را با x402 پولی کنم؟", en: "Can I monetize my API with x402?" },
        answer: {
          fa: "بله؛ مدل پرداخت به‌ازای هر درخواست برای APIها، داده و سرویس‌های هوش مصنوعی قابل پیاده‌سازی است. برای طراحی و پیاده‌سازی، از فرم «دریافت خدمت» درخواست ثبت کنید.",
          en: "Yes — pay-per-request monetization can be implemented for APIs, data and AI services. Submit a service request for design and implementation.",
        },
      },
      {
        question: { fa: "تفاوت x402 با اشتراک ماهانه چیست؟", en: "How is x402 different from monthly subscriptions?" },
        answer: {
          fa: "در اشتراک، کاربر پیش‌پرداخت می‌کند و حساب می‌سازد؛ در x402 پرداخت دقیقاً به‌ازای مصرف و در لحظهٔ درخواست انجام می‌شود — مدلی که برای ایجنت‌ها و مصرف ماشینی طبیعی‌تر است.",
          en: "With subscriptions, users prepay and create accounts; with x402, payment happens exactly per use, at request time — a model that fits agents and machine consumption naturally.",
        },
      },
    ],
    cta: {
      text: {
        fa: "برای پیاده‌سازی پرداخت x402 یا اتوماسیون ایجنت‌ها، درخواست خدمت ثبت کنید.",
        en: "Request x402 payment implementation or agent automation.",
      },
      href: "/service-request?service=ai-automation",
    },
    internalLinks: [
      {
        href: "/products/response",
        anchor: { fa: "پاسخگوی هوشمند response", en: "response smart responder" },
        note: "Link where agent/automation use cases are discussed (FA: /fa/products/response).",
      },
      {
        href: "/articles/banks-becoming-wallets",
        anchor: { fa: "بانک‌ها در حال تبدیل شدن به کیف پول‌اند", en: "Banks are becoming wallets" },
        note: "Cross-link the finance-infrastructure pair (FA: /articles/fa/banks-becoming-wallets).",
      },
      {
        href: "/faq",
        anchor: { fa: "سوالات متداول", en: "FAQs" },
        note: "Closing-area link (FA: /fa/faq).",
      },
    ],
    mergeNotes: [
      "Append FAQ block + FAQPage JSON-LD to EN and FA versions.",
      "Confirm the payment-assets answer against the live article before publishing.",
    ],
  },
  {
    slug: "admin-key-web3-security",
    // Live state: EN only. FA FAQs below are a PROPOSED translation draft to
    // ship together with a proposed FA translation of the article itself.
    faFaqsAreProposal: true,
    faqs: [
      {
        question: { fa: "کلید ادمین در قرارداد هوشمند چیست؟", en: "What is an admin key in a smart contract?" },
        answer: {
          fa: "کلید ادمین (کلید مالک) حسابی است که اختیارات ویژه روی قرارداد دارد؛ مثل تغییر پارامترها، توقف اضطراری (Pause) یا ارتقا. همین تمرکز اختیار، آن را به مهم‌ترین نقطهٔ ریسک امنیتی قرارداد تبدیل می‌کند.",
          en: "An admin (owner) key is the account holding privileged powers over a contract — changing parameters, emergency pausing, or upgrades. That concentration of power makes it the contract's most important security risk point.",
        },
      },
      {
        question: { fa: "چرا کلید ادمین خطرناک است؟", en: "Why is the admin key dangerous?" },
        answer: {
          fa: "اگر کلید ادمین لو برود یا سوءاستفاده شود، مهاجم می‌تواند پارامترهای قرارداد را تغییر دهد یا دارایی‌ها را به خطر بیندازد. بسیاری از حوادث امنیتی Web3 از کلیدهای ادمینِ ناامن شروع شده‌اند، نه از خود کد قرارداد.",
          en: "If an admin key leaks or is abused, an attacker can change contract parameters or endanger assets. Many Web3 security incidents start from poorly secured admin keys, not from the contract code itself.",
        },
      },
      {
        question: { fa: "چطور کلید ادمین را امن نگه داریم؟", en: "How should an admin key be secured?" },
        answer: {
          fa: "نگهداری آفلاین یا در کیف پول سخت‌افزاری، استفاده از چندامضایی (Multisig) برای اختیارات حساس، محدود کردن اختیارات هر کلید و پایش تراکنش‌های ادمین. جزئیات عملی در متن مقاله آمده است.",
          en: "Offline or hardware-wallet storage, multisig for sensitive powers, least-privilege scoping per key, and monitoring admin transactions. Practical details are in the article body.",
        },
        // TODO_MEHRDAD: align with the live article's exact recommendations.
      },
      {
        question: { fa: "Multisig چه کمکی می‌کند؟", en: "How does multisig help?" },
        answer: {
          fa: "در Multisig اجرای عمل حساس به تأیید چند کلید نیاز دارد؛ پس لو رفتن یک کلید به‌تنهایی کافی نیست و ریسک تک‌نقطه‌ای از بین می‌رود.",
          en: "With multisig, a sensitive action needs approval from multiple keys, so a single leaked key is not enough and the single point of failure disappears.",
        },
      },
      {
        question: { fa: "آیا برای قرارداد من بازبینی امنیتی انجام می‌دهید؟", en: "Can you review my contract's security?" },
        answer: {
          fa: "بازبینی منطق قرارداد و مدل اختیارات ادمین بخشی از خدمات بلاکچین است؛ برای بررسی قرارداد شما، از فرم «دریافت خدمت» درخواست ثبت کنید. توجه: بازبینی جایگزین آدیت رسمی شرکت‌های تخصصی نیست و دامنهٔ آن پیش از شروع شفاف مشخص می‌شود.",
          en: "Contract-logic and admin-privilege review is part of the blockchain service; submit a service request for your contract. Note: a review does not replace a formal audit by a specialized firm, and its scope is defined transparently before work starts.",
        },
      },
    ],
    cta: {
      text: {
        fa: "برای بازبینی امنیتی قرارداد و مدل کلید ادمین، درخواست خدمت ثبت کنید.",
        en: "Request a contract and admin-key security review.",
      },
      href: "/service-request?service=blockchain-web3",
    },
    internalLinks: [
      {
        href: "/products/krnt-smart-contract",
        anchor: { fa: "قرارداد هوشمند KRNT", en: "KRNT smart contract" },
        note: "Link as a real-world contract example with Pause/admin controls (FA: /fa/products/krnt-smart-contract).",
      },
      {
        href: "/articles/building-dex-bsc",
        anchor: { fa: "چطور یک DEX روی BSC ساخته می‌شود", en: "How a DEX is built on BSC" },
        note: "Related reading on contract deployment stages (FA: /articles/fa/building-dex-bsc).",
      },
      {
        href: "/faq",
        anchor: { fa: "سوالات متداول", en: "FAQs" },
        note: "Closing-area link (FA: /fa/faq).",
      },
    ],
    mergeNotes: [
      "EN: append FAQ block + FAQPage JSON-LD.",
      "FA: this article has no FA version yet. Proposal — translate the article to /articles/fa/admin-key-web3-security and ship the fa FAQ draft above with it; add hreflang pair + sitemap entries at that time (sitemap.ts already documents where).",
      "Verify the key-security recommendations against the live article's exact guidance.",
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// NEW SEED ARTICLES (3) — buyer-intent, from Mehrdad's real work.
// ─────────────────────────────────────────────────────────────────────────────

export const newArticles: Article[] = [
  {
    slug: "building-dex-bsc",
    title: {
      fa: "چطور یک DEX روی BSC ساخته می‌شود",
      en: "How a DEX Is Built on BSC",
    },
    description: {
      fa: "مراحل واقعی ساخت یک صرافی غیرمتمرکز روی Binance Smart Chain: قراردادهای سواپ و نقدینگی، اتصال کیف پول، تست و عرضه — بر اساس تجربهٔ ساخت صراف (Sarraff).",
      en: "The real stages of building a decentralized exchange on Binance Smart Chain: swap and liquidity contracts, wallet connection, testing and launch — based on building Sarraff.",
    },
    summary: {
      fa: "پاسخ کوتاه: یک DEX روی BSC از سه لایه ساخته می‌شود — قراردادهای هوشمند سواپ و استخر نقدینگی با Solidity، فرانت‌اند اتصال کیف پول (مثل Next.js با ابزارهای Web3) و لایهٔ داده برای قیمت و نمایش جفت‌ارزها. ساخت از طراحی توکنومیکس و قرارداد شروع می‌شود، روی تست‌نت آزموده می‌شود و فقط پس از بازبینی امنیتی روی شبکهٔ اصلی عرضه می‌شود. صراف (Sarraff) نمونهٔ زندهٔ همین مسیر است.",
      en: "Short answer: a DEX on BSC is built in three layers — Solidity smart contracts for swaps and liquidity pools, a wallet-connected frontend (such as Next.js with Web3 tooling), and a data layer for prices and pairs. Development starts with tokenomics and contract design, is tested on testnet, and launches on mainnet only after security review. Sarraff is a live example of this path.",
    },
    datePublished: "2026-12-20",
    readingMinutes: 7,
    relatedProductSlug: "sarraff",
    sections: [
      {
        heading: { fa: "DEX دقیقاً چه کاری انجام می‌دهد؟", en: "What does a DEX actually do?" },
        paragraphs: [
          {
            fa: "صرافی غیرمتمرکز (DEX) به کاربر اجازه می‌دهد بدون واسطهٔ مرکزی، توکن‌ها را مستقیم از کیف پول خودش سواپ کند. به‌جای دفتر سفارش یک شرکت، نقدینگی در استخرهایی روی قرارداد هوشمند قرار دارد و قیمت از نسبت موجودی استخر به دست می‌آید.",
            en: "A decentralized exchange (DEX) lets users swap tokens directly from their own wallet, without a central intermediary. Instead of a company's order book, liquidity sits in on-chain pools, and price comes from the pool's reserve ratio.",
          },
          {
            fa: "صراف (sarraff.in) روی Binance Smart Chain همین مدل را پیاده می‌کند: سواپ توکن، مدیریت نقدینگی و مینت توکن KRNT، با فرانت‌اند Next.js و قراردادهای Solidity.",
            en: "Sarraff (sarraff.in) implements this model on Binance Smart Chain: token swapping, liquidity management and KRNT minting, with a Next.js frontend and Solidity contracts.",
          },
        ],
      },
      {
        heading: { fa: "مرحلهٔ ۱: طراحی توکنومیکس و قراردادها", en: "Stage 1: Tokenomics and contract design" },
        paragraphs: [
          {
            fa: "قبل از هر کدی، مدل اقتصادی مشخص می‌شود: کدام جفت‌ارزها، کارمزد سواپ چطور تقسیم می‌شود، تأمین‌کنندهٔ نقدینگی چه سهمی می‌گیرد و توکن پلتفرم (اگر وجود دارد) چه نقشی دارد. این تصمیم‌ها مستقیم داخل قراردادها پیاده می‌شوند و بعد از Deploy تغییرشان دشوار است؛ پس مرحلهٔ طراحی مهم‌ترین مرحله است.",
            en: "Before any code, the economic model is defined: which pairs, how swap fees are split, what liquidity providers earn, and what role a platform token (if any) plays. These decisions are baked into the contracts and are hard to change after deployment, which makes design the most important stage.",
          },
          {
            fa: "قراردادهای اصلی معمولاً شامل قرارداد استخر و سواپ، قرارداد توکن (BEP-20) و در صورت نیاز قراردادهای کمکی مثل مینت یا توزیع پاداش است. در پروژهٔ KRNT، قرارداد توکن با قابلیت‌هایی مثل مالیات پویا، نقدینگی خودکار و Reflection از صفر طراحی شد.",
            en: "Core contracts usually include the pool/swap contract, the BEP-20 token contract, and helper contracts such as minting or reward distribution when needed. In the KRNT project, the token contract was designed from scratch with dynamic tax, auto-liquidity and reflection.",
          },
        ],
      },
      {
        heading: { fa: "مرحلهٔ ۲: فرانت‌اند و اتصال کیف پول", en: "Stage 2: Frontend and wallet connection" },
        paragraphs: [
          {
            fa: "کاربر DEX را از طریق یک وب‌اپ می‌بیند: اتصال کیف پول، انتخاب جفت‌ارز، نمایش قیمت و اسلیپیج (Slippage) و تأیید تراکنش. فرانت‌اند با Next.js و TypeScript ساخته می‌شود و با کتابخانه‌های Web3 به قراردادها وصل می‌شود؛ همهٔ امضاها در کیف پول خود کاربر انجام می‌شود و پلتفرم هرگز کلید خصوصی را نمی‌بیند.",
            en: "Users see the DEX through a web app: wallet connection, pair selection, price and slippage display, and transaction confirmation. The frontend is built with Next.js and TypeScript and talks to the contracts via Web3 libraries; all signing happens in the user's own wallet, and the platform never sees private keys.",
          },
        ],
      },
      {
        heading: { fa: "مرحلهٔ ۳: تست روی تست‌نت و بازبینی امنیتی", en: "Stage 3: Testnet testing and security review" },
        paragraphs: [
          {
            fa: "قراردادها اول روی تست‌نت BSC Deploy و با سناریوهای واقعی آزموده می‌شوند: سواپ با مقادیر مختلف، افزودن و برداشت نقدینگی و شرایط مرزی مثل نقدینگی کم. چون قرارداد Deployشده روی شبکهٔ اصلی قابل ویرایش نیست، بازبینی منطق و امنیت پیش از عرضه حیاتی است؛ از جمله مدل اختیارات کلید ادمین که در مقالهٔ «امنیت کلید ادمین در Web3» جداگانه بررسی شده است.",
            en: "Contracts are first deployed to BSC testnet and exercised with realistic scenarios: swaps of different sizes, adding and removing liquidity, and edge cases such as low liquidity. Because a mainnet contract cannot be edited after deployment, logic and security review before launch is critical — including the admin-key privilege model covered separately in the “Admin Key Security in Web3” article.",
          },
          // TODO_MEHRDAD: describe your actual testing/audit practice (tools,
          // third-party audit policy) to make this section specific.
        ],
      },
      {
        heading: { fa: "مرحلهٔ ۴: عرضه و نقدینگی اولیه", en: "Stage 4: Launch and initial liquidity" },
        paragraphs: [
          {
            fa: "پس از تست، قراردادها روی شبکهٔ اصلی Deploy می‌شوند، نقدینگی اولیه به استخرها اضافه می‌شود و فرانت‌اند به قراردادهای اصلی وصل می‌شود. از این نقطه، پایش استخرها و پاسخ به بازخورد کاربران بخشی از کار محصول است، نه پایان آن.",
            en: "After testing, contracts deploy to mainnet, initial liquidity is added to the pools, and the frontend points at the live contracts. From there, monitoring pools and responding to user feedback becomes part of the product work, not the end of it.",
          },
        ],
      },
      {
        heading: { fa: "هزینه و زمان ساخت DEX به چه بستگی دارد؟", en: "What do DEX cost and timeline depend on?" },
        paragraphs: [
          {
            fa: "به دامنهٔ کار: تعداد قراردادها و پیچیدگی توکنومیکس، نیاز به استخر اختصاصی یا استفاده از زیرساخت موجود، طراحی فرانت‌اند و عمق بازبینی امنیتی. یک DEX متمرکز با چند جفت‌ارز، با یک پلتفرم DeFi چندمحصولی قابل مقایسه نیست؛ برآورد دقیق پس از تعریف دامنه ارائه می‌شود.",
            en: "On scope: the number of contracts and tokenomics complexity, custom pools versus existing infrastructure, frontend design, and depth of security review. A focused DEX with a few pairs is not comparable to a multi-product DeFi platform; an exact estimate follows scoping.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: { fa: "برای ساخت DEX روی BSC چه چیزی لازم است؟", en: "What is needed to build a DEX on BSC?" },
        answer: {
          fa: "مدل اقتصادی مشخص، قراردادهای Solidity برای سواپ و نقدینگی، فرانت‌اند اتصال کیف پول و برنامهٔ تست و بازبینی امنیتی. شروع کار با تعریف دامنه در فرم «دریافت خدمت» است.",
          en: "A defined economic model, Solidity contracts for swaps and liquidity, a wallet-connected frontend, and a testing and security-review plan. Start by scoping the work via the service-request form.",
        },
      },
      {
        question: { fa: "آیا توکن هم برای DEX من ساخته می‌شود؟", en: "Can a token be built for my DEX too?" },
        answer: {
          fa: "بله؛ توکن BEP-20 با توکنومیکس اختصاصی (مثل مالیات پویا یا Reflection) قابل طراحی است؛ نمونه‌اش قرارداد توکن KRNT روی BSCScan است.",
          en: "Yes — a BEP-20 token with custom tokenomics (such as dynamic tax or reflection) can be designed; the KRNT token contract on BSCScan is an example.",
        },
      },
      {
        question: { fa: "قراردادها قبل از عرضه چطور تست می‌شوند؟", en: "How are contracts tested before launch?" },
        answer: {
          fa: "روی تست‌نت BSC با سناریوهای سواپ و نقدینگی و شرایط مرزی؛ عرضه روی شبکهٔ اصلی فقط پس از بازبینی منطق قرارداد انجام می‌شود.",
          en: "On BSC testnet with swap, liquidity and edge-case scenarios; mainnet launch happens only after contract-logic review.",
        },
      },
      {
        question: { fa: "کاربر برای استفاده از DEX چه نیاز دارد؟", en: "What does a user need to use the DEX?" },
        answer: {
          fa: "یک کیف پول سازگار با BSC و مقداری BNB برای کارمزد شبکه. همهٔ تراکنش‌ها با امضای خود کاربر انجام می‌شود.",
          en: "A BSC-compatible wallet and some BNB for network fees. Every transaction is signed by the user themselves.",
        },
      },
      {
        question: { fa: "هزینهٔ ساخت DEX چقدر است؟", en: "How much does building a DEX cost?" },
        answer: {
          fa: "به دامنهٔ قراردادها، توکنومیکس، طراحی و بازبینی امنیتی بستگی دارد؛ پس از تعریف دامنه، برآورد شفاف ارائه می‌شود.",
          en: "It depends on contract scope, tokenomics, design and security review; a transparent estimate follows scoping.",
        },
      },
    ],
    cta: {
      text: {
        fa: "برای ساخت DEX یا محصول DeFi، دامنهٔ پروژه‌تان را در فرم «دریافت خدمت» شرح دهید.",
        en: "Describe your DEX or DeFi project scope in the service-request form.",
      },
      href: "/service-request?service=blockchain-web3",
    },
  },
  {
    slug: "response-smart-support",
    title: {
      fa: "پاسخگوی هوشمند response برای سایت شما",
      en: "The response Smart Responder for Your Website",
    },
    description: {
      fa: "response چطور به پرسش‌های مشتریان از پایگاه دانش خودتان پاسخ می‌دهد؟ امکانات، کانال‌ها، پلن‌های B و C و قیمت شفاف — همراه دموی زنده.",
      en: "How does response answer customer questions from your own knowledge base? Features, channels, Plans B and C, and transparent pricing — with a live demo.",
    },
    summary: {
      fa: "پاسخ کوتاه: response یک پاسخگوی هوشمند است که فقط بر اساس پایگاه دانش کسب‌وکار شما (پرسش‌های متداول، توضیحات محصول، شرایط فروش) به مشتری پاسخ می‌دهد — در ویجت سایت و کانال‌هایی مثل تلگرام و واتس‌اپ. سورس آن ۱۴۹ دلار است؛ پلن B (سورس + نصب) ۲۴۹ دلار و پلن C (سورس + نصب + یک سال پشتیبانی) ۳۹۹ دلار. دموی زنده: response.krntcoin.workers.dev",
      en: "Short answer: response is a smart responder that answers customers only from your business's own knowledge base (FAQs, product details, sales terms) — in a website widget and channels like Telegram and WhatsApp. The source is $149; Plan B (source + installation) is $249 and Plan C (source + installation + one year of support) is $399. Live demo: response.krntcoin.workers.dev",
    },
    datePublished: "2026-12-20",
    readingMinutes: 5,
    relatedProductSlug: "response",
    sections: [
      {
        heading: { fa: "مشکل: پرسش‌های تکراری، پاسخ‌های دیرهنگام", en: "The problem: repetitive questions, slow answers" },
        paragraphs: [
          {
            fa: "بخش بزرگی از پیام‌های مشتریان تکراری است: قیمت چقدر است؟ چطور بخرم؟ ارسال چطور انجام می‌شود؟ ضمانت دارید؟ وقتی پاسخ این پرسش‌ها دیر برسد، مشتری می‌رود؛ وقتی پاسخ‌ها در کانال‌های مختلف متفاوت باشند، اعتماد از بین می‌رود. response برای همین مسئله ساخته شده است: پاسخ فوری، یکدست و دقیقاً بر اساس اطلاعات خود کسب‌وکار.",
            en: "Most customer messages are repetitive: What is the price? How do I buy? How does shipping work? Is there a warranty? When answers arrive late, customers leave; when answers differ across channels, trust erodes. response exists for exactly this: instant, consistent answers based strictly on the business's own information.",
          },
        ],
      },
      {
        heading: { fa: "response چطور کار می‌کند؟", en: "How does response work?" },
        paragraphs: [
          {
            fa: "شما پایگاه دانش را تعریف می‌کنید: پرسش‌های متداول، توضیحات محصولات، شرایط پرداخت و تحویل. موتور پاسخ‌دهی response — که روی Cloudflare Workers و D1 اجرا می‌شود — پرسش مشتری را با همین دانش تطبیق می‌دهد و لایهٔ هوش مصنوعی پاسخ را فقط از همان دانش می‌سازد؛ خارج از پایگاه دانش، پاسخ ساختگی تولید نمی‌شود.",
            en: "You define the knowledge base: FAQs, product descriptions, payment and delivery terms. The response engine — running on Cloudflare Workers and D1 — matches the customer's question against that knowledge, and the AI layer builds the answer only from it; nothing is invented beyond the knowledge base.",
          },
          {
            fa: "response علاوه بر پاسخ‌دهی، در مسیر خرید هم کمک می‌کند: محصول مرتبط با نیاز مشتری را پیشنهاد می‌دهد و مراحل تسویه را راهنمایی می‌کند تا گفتگو به خرید برسد، نه فقط به پاسخ.",
            en: "Beyond answering, response also helps along the purchase path: it recommends products matching the customer's need and guides checkout steps, so conversations lead to purchases, not just answers.",
          },
        ],
      },
      {
        heading: { fa: "در چه کانال‌هایی فعال می‌شود؟", en: "Which channels does it run on?" },
        paragraphs: [
          {
            fa: "ویجت سایت، تلگرام، بله، واتس‌اپ، اینستاگرام، مسنجر و وب‌هوک. پایگاه دانش یک بار تعریف می‌شود و در همهٔ کانال‌ها پاسخ یکدست می‌دهد؛ فعال‌سازی هر کانال به دسترسی‌های همان پلتفرم بستگی دارد و در مرحلهٔ نصب انجام می‌شود.",
            en: "Website widget, Telegram, Bale, WhatsApp, Instagram, Messenger and webhooks. The knowledge base is defined once and answers consistently everywhere; each channel's activation depends on that platform's access and is handled during installation.",
          },
        ],
      },
      {
        heading: { fa: "پلن‌ها و قیمت — شفاف و بدون ابهام", en: "Plans and pricing — transparent, no ambiguity" },
        paragraphs: [
          {
            fa: "سه مسیر خرید وجود دارد: سورس response به‌تنهایی با قیمت ۱۴۹ دلار در BlockBazar برای تیم‌هایی که خودشان نصب می‌کنند؛ پلن B با قیمت ۲۴۹ دلار شامل سورس به‌همراه نصب و راه‌اندازی؛ و پلن C با قیمت ۳۹۹ دلار شامل نصب و یک سال پشتیبانی.",
            en: "There are three purchase paths: the response source alone for $149 on BlockBazar, for teams that install it themselves; Plan B at $249 with source plus installation and setup; and Plan C at $399 with installation plus one year of support.",
          },
          {
            fa: "نرخ تومانی پلن‌ها به‌صورت پیشنهادی ۱۲٫۹ میلیون تومان (پلن B) و ۱۹٫۹ میلیون تومان (پلن C) است و نرخ نهایی پس از تأیید در فروشگاه اعلام می‌شود. برای ثبت سفارش با نرخ روز، از فرم «دریافت خدمت» پیام بفرستید تا پیش‌فاکتور شفاف دریافت کنید.",
            en: "Proposed Toman rates are 12.9M (Plan B) and 19.9M (Plan C); final rates will be announced on the store once confirmed. To order at the current rate, use the service-request form for a transparent quote.",
          },
          // TODO_MEHRDAD: confirm final Toman rates, installation scope and
          // Plan C support terms/SLA, then remove the "proposed" wording.
        ],
      },
      {
        heading: { fa: "قبل از خرید، دموی زنده را ببینید", en: "See the live demo before buying" },
        paragraphs: [
          {
            fa: "دموی response در response.krntcoin.workers.dev فعال است؛ از آن پرسش بپرسید و کیفیت پاسخ‌ها را خودتان بسنجید. برای نصب روی سایت و کانال‌های کسب‌وکارتان، پلن B یا C را از فرم «دریافت خدمت» سفارش دهید.",
            en: "The response demo is live at response.krntcoin.workers.dev — ask it questions and judge the answer quality yourself. To install it on your site and channels, order Plan B or C via the service-request form.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: { fa: "آیا response پاسخ اشتباه یا ساختگی می‌دهد؟", en: "Can response give wrong or made-up answers?" },
        answer: {
          fa: "پاسخ‌ها فقط از پایگاه دانش خودتان ساخته می‌شوند؛ وقتی پاسخ در دانش شما نباشد، سیستم به‌جای حدس زدن، مشتری را به راه تماس انسانی هدایت می‌کند. کیفیت پاسخ‌ها به کامل بودن پایگاه دانش بستگی دارد.",
          en: "Answers are built only from your knowledge base; when an answer isn't in it, the system routes the customer to a human contact instead of guessing. Answer quality depends on how complete the knowledge base is.",
        },
      },
      {
        question: { fa: "برای اجرا به سرور نیاز دارم؟", en: "Do I need a server to run it?" },
        answer: {
          fa: "خیر؛ response روی Cloudflare Workers و D1 اجرا می‌شود و سرور اختصاصی لازم ندارد.",
          en: "No — response runs on Cloudflare Workers and D1 and needs no dedicated server.",
        },
      },
      {
        question: { fa: "نصب پلن B شامل چه کارهایی است؟", en: "What does Plan B installation include?" },
        answer: {
          fa: "استقرار روی Cloudflare، اتصال دامنه و کانال‌های انتخابی و بارگذاری پایگاه دانش اولیه. دامنهٔ دقیق پیش از شروع در پیش‌فاکتور مشخص می‌شود.",
          en: "Cloudflare deployment, domain and channel connection, and loading the initial knowledge base. Exact scope is specified in the quote before work starts.",
        },
      },
      {
        question: { fa: "پشتیبانی پلن C چه مدت و با چه شرایطی است؟", en: "How long is Plan C support and on what terms?" },
        answer: {
          fa: "یک سال پشتیبانی برای رفع اشکال و راهنمایی استفاده؛ شرایط دقیق و زمان پاسخ‌گویی در قرارداد پشتیبانی نوشته می‌شود.",
          en: "One year of support for troubleshooting and usage guidance; exact terms and response times are written in the support agreement.",
        },
      },
      {
        question: { fa: "قیمت نهایی تومانی چقدر است؟", en: "What is the final Toman price?" },
        answer: {
          fa: "نرخ پیشنهادی پلن B برابر ۱۲٫۹ و پلن C برابر ۱۹٫۹ میلیون تومان است؛ نرخ نهایی پس از تأیید اعلام می‌شود. برای نرخ روز، درخواست خدمت ثبت کنید.",
          en: "Proposed rates are 12.9M Toman (Plan B) and 19.9M Toman (Plan C); final rates will be announced once confirmed. Submit a service request for the current rate.",
        },
      },
    ],
    cta: {
      text: {
        fa: "برای نصب response روی سایتتان (پلن B یا C) درخواست خدمت ثبت کنید.",
        en: "Request response installation for your site (Plan B or C).",
      },
      href: "/service-request?service=product:response",
    },
  },
  {
    slug: "railsync-raja-booking",
    title: {
      fa: "افزونه کروم RailSync چطور رزرو رجا را ساده می‌کند",
      en: "How the RailSync Chrome Extension Simplifies Raja Booking",
    },
    description: {
      fa: "RailSync یک افزونهٔ کروم است که فرایند رزرو بلیت قطار در سامانهٔ رجا را ساده‌تر می‌کند. این افزونه چه کاری انجام می‌دهد، الان در چه مرحله‌ای است و چطور می‌توانید در تست آن شرکت کنید؟",
      en: "RailSync is a Chrome extension that simplifies train-ticket booking in the Raja system. What does it do, what stage is it at, and how can you join testing?",
    },
    summary: {
      fa: "پاسخ کوتاه: RailSync یک افزونهٔ مرورگر کروم است که با JavaScript ساخته شده تا کار با سامانهٔ رجا و رزرو بلیت قطار را ساده‌تر کند. محصول در حال حاضر در مرحلهٔ تست مشتری است و عرضهٔ عمومی و قیمت نهایی آن هنوز اعلام نشده است؛ اطلاعات تکمیلی در railsync.ir منتشر می‌شود.",
      en: "Short answer: RailSync is a Chrome browser extension built with JavaScript to make using the Raja system and booking train tickets simpler. The product is currently in customer testing; general release and final pricing have not been announced yet. More information is published at railsync.ir.",
    },
    datePublished: "2026-12-20",
    readingMinutes: 4,
    relatedProductSlug: "railsync",
    sections: [
      {
        heading: { fa: "مسئله: رزرو بلیت قطار نباید این‌قدر سخت باشد", en: "The problem: booking a train ticket shouldn't be this hard" },
        paragraphs: [
          {
            fa: "رزرو بلیت قطار در سامانهٔ رجا برای بسیاری از مسافران فرایندی زمان‌بر است: جستجو، انتخاب قطار و صندلی و تکمیل اطلاعات، همه در چند مرحلهٔ جدا. RailSync برای کم کردن همین اصطکاک ساخته شده است — یک افزونهٔ کروم که تجربهٔ کار با سامانهٔ رجا را ساده‌تر می‌کند.",
            en: "Booking a train ticket in the Raja system is a time-consuming process for many travelers: searching, choosing a train and seat, and completing details across several separate steps. RailSync was built to reduce that friction — a Chrome extension that makes working with the Raja system simpler.",
          },
        ],
      },
      {
        heading: { fa: "RailSync چطور کار می‌کند؟", en: "How does RailSync work?" },
        paragraphs: [
          {
            fa: "RailSync به‌صورت افزونهٔ کروم روی مرورگر نصب می‌شود و هنگام کار با سامانهٔ رجا، فرایند رزرو را ساده‌تر می‌کند. افزونه با JavaScript ساخته شده و سبک است؛ یعنی بدون نرم‌افزار جدا، داخل همان مرورگری کار می‌کند که با آن بلیت می‌خرید.",
            en: "RailSync installs as a Chrome extension and simplifies the booking process while you use the Raja system. Built with JavaScript, it is lightweight and works inside the same browser you already use to buy tickets — no separate software needed.",
          },
          // TODO_MEHRDAD: describe RailSync's concrete features here (which
          // steps it simplifies/automates) once finalized for release.
        ],
      },
      {
        heading: { fa: "وضعیت فعلی: تست مشتری", en: "Current status: customer testing" },
        paragraphs: [
          {
            fa: "RailSync در حال حاضر در مرحلهٔ تست مشتری قرار دارد؛ یعنی پیش از عرضهٔ عمومی، با کاربران واقعی آزموده می‌شود تا اشکال‌ها پیش از انتشار برطرف شوند. قیمت نهایی و تاریخ عرضهٔ عمومی هنوز اعلام نشده است و پس از پایان تست، در railsync.ir منتشر می‌شود.",
            en: "RailSync is currently in customer testing: before general release it is being exercised by real users so issues are fixed before launch. Final pricing and the public release date have not been announced yet and will be published at railsync.ir after testing.",
          },
          {
            fa: "اگر مسافر پرتکرار رجا هستید و می‌خواهید در تست شرکت کنید یا از عرضهٔ عمومی باخبر شوید، از فرم «دریافت خدمت» پیام بفرستید.",
            en: "If you are a frequent Raja traveler and want to join testing or be notified about the public release, send a message via the service-request form.",
          },
        ],
      },
      {
        heading: { fa: "افزونهٔ کروم برای کسب‌وکار شما؟", en: "A Chrome extension for your business?" },
        paragraphs: [
          {
            fa: "RailSync نمونه‌ای از یک الگوی پرکاربرد است: وقتی کاربران شما هر روز با یک سامانهٔ وب مشخص کار می‌کنند، یک افزونهٔ مرورگر می‌تواند کارهای تکراری را ساده و خطاها را کم کند. توسعهٔ افزونهٔ کروم و ابزارهای اتوماسیون مرورگر جزو خدمات محصولات دیجیتال و اتوماسیون است؛ نیازتان را در فرم «دریافت خدمت» شرح دهید.",
            en: "RailSync is an example of a widely useful pattern: when your users work with a specific web system every day, a browser extension can simplify repetitive tasks and reduce errors. Chrome extension and browser-automation development is part of the digital products and automation services; describe your needs in the service-request form.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: { fa: "RailSync الان قابل دانلود است؟", en: "Can I download RailSync now?" },
        answer: {
          fa: "محصول در مرحلهٔ تست مشتری است و عرضهٔ عمومی هنوز اعلام نشده است؛ اخبار عرضه در railsync.ir منتشر می‌شود.",
          en: "The product is in customer testing and general release has not been announced yet; release news will appear at railsync.ir.",
        },
      },
      {
        question: { fa: "قیمت RailSync چقدر خواهد بود؟", en: "How much will RailSync cost?" },
        answer: {
          fa: "قیمت نهایی هنوز اعلام نشده است؛ پس از پایان تست مشتری مشخص و در railsync.ir منتشر می‌شود.",
          en: "Final pricing has not been announced; it will be set after customer testing and published at railsync.ir.",
        },
      },
      {
        question: { fa: "روی چه مرورگرهایی کار می‌کند؟", en: "Which browsers does it support?" },
        answer: {
          fa: "RailSync به‌عنوان افزونهٔ کروم ساخته شده است. پشتیبانی از مرورگرهای دیگر در صورت افزوده شدن اعلام می‌شود.",
          en: "RailSync is built as a Chrome extension. Support for other browsers will be announced if added.",
        },
      },
      {
        question: { fa: "چطور در تست مشتری شرکت کنم؟", en: "How can I join customer testing?" },
        answer: {
          fa: "از فرم «دریافت خدمت» همین سایت پیام بفرستید و بنویسید برای تست RailSync درخواست می‌دهید؛ راه تماس را هم مشخص کنید.",
          en: "Send a message via this site's service-request form mentioning RailSync testing, and include your contact route.",
        },
      },
      {
        question: { fa: "آیا اطلاعات من در افزونه ذخیره می‌شود؟", en: "Is my data stored by the extension?" },
        answer: {
          fa: "سیاست حریم خصوصی RailSync پیش از عرضهٔ عمومی به‌صورت شفاف در railsync.ir منتشر می‌شود. برای پرسش دقیق، از فرم «دریافت خدمت» پیام بفرستید.",
          en: "RailSync's privacy policy will be published transparently at railsync.ir before general release. For specific questions, use the service-request form.",
        },
        // TODO_MEHRDAD: confirm RailSync data-handling for a precise answer.
      },
    ],
    cta: {
      text: {
        fa: "برای شرکت در تست RailSync یا سفارش افزونهٔ کروم، درخواست خدمت ثبت کنید.",
        en: "Join RailSync testing or order a Chrome extension via the service-request form.",
      },
      href: "/service-request?service=product:railsync",
    },
  },
];

export function getNewArticle(slug: string): Article | undefined {
  return newArticles.find((a) => a.slug === slug);
}

/** All articles for index/sitemap purposes (live existing + new). */
export interface ArticleIndexEntry {
  slug: string;
  hasFa: boolean;
  isNew: boolean;
  title: BilingualText;
  description?: BilingualText;
}

export const articleIndex: ArticleIndexEntry[] = [
  ...newArticles.map((a) => ({
    slug: a.slug,
    hasFa: true,
    isNew: true,
    title: a.title,
    description: a.description,
  })),
  ...existingArticles.map((a) => ({
    slug: a.slug,
    hasFa: a.hasFa,
    isNew: false,
    title: a.workingTitle,
  })),
];
