// PageShell — minimal header/footer for the new server-rendered pages.
// Matches the live site's dark glass / teal structure additively:
// reuses .site .dark .wrap .nav .footer classes from globals.css and adds
// the new links (Products, FAQ, Service Request) plus a language switch
// to the counterpart URL. Live URL pattern: EN at root, FA under /fa
// (articles FA under /articles/fa — pass langHref explicitly).
import Link from "next/link";
import type { ReactNode } from "react";
import type { Lang } from "../lib/site-data";
import { siteInfo } from "../lib/site-data";

interface PageShellProps {
  lang: Lang;
  /** URL of this same page in the other language. */
  langHref: string;
  children: ReactNode;
}

export default function PageShell({ lang, langHref, children }: PageShellProps) {
  const fa = lang === "fa";
  const prefix = fa ? "/fa" : "";
  const articlesHref = fa ? "/articles/fa" : "/articles";

  const nav = [
    { href: fa ? "/fa" : "/", label: fa ? "خانه" : "Home" },
    { href: articlesHref, label: fa ? "مقالات" : "Articles" },
    { href: `${prefix}/products`, label: fa ? "محصولات" : "Products" },
    { href: `${prefix}/faq`, label: fa ? "سوالات متداول" : "FAQ" },
    { href: `${prefix}/service-request`, label: fa ? "دریافت خدمت" : "Service Request" },
  ];

  return (
    <main dir={fa ? "rtl" : "ltr"} className="site dark">
      <div className="ambient a1" />
      <div className="ambient a2" />
      <div className="noise" />

      <header className="nav wrap">
        <Link href={fa ? "/fa" : "/"} className="brand">
          <span className="brand-mark">M</span>
          <span>{siteInfo.name[lang]}</span>
        </Link>
        <nav>
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="nav-right">
          <Link className="lang" href={langHref} aria-label="Switch language">
            {fa ? "EN" : "FA"}
          </Link>
        </div>
      </header>

      {children}

      <footer className="footer">
        <div className="wrap footer-inner">
          <div className="footer-brand">
            <Link href={fa ? "/fa" : "/"} className="brand">
              <span className="brand-mark">M</span>
              <span>{siteInfo.name[lang]}</span>
            </Link>
            <p>
              {fa
                ? "مهندس ارشد بلاکچین و فول‌استک؛ ساخت سیستم‌های Web3، فول‌استک و مبتنی بر هوش مصنوعی."
                : "Senior Blockchain & Full-Stack Engineer building Web3, full-stack and AI-powered systems."}
            </p>
          </div>
          <nav className="footer-nav">
            {nav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
            <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
            <a href={siteInfo.telegram} target="_blank" rel="noopener noreferrer">
              {siteInfo.telegramHandle}
            </a>
          </nav>
        </div>
        <div className="wrap footer-bottom">
          <span>
            © {new Date().getFullYear()} {siteInfo.name[lang]}.{" "}
            {fa ? "تمامی حقوق محفوظ است." : "All rights reserved."}
          </span>
        </div>
      </footer>
    </main>
  );
}
