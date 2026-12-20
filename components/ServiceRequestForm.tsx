"use client";

// ServiceRequestForm — «دریافت خدمت» form (client component).
// Persian-first with EN toggle, consistent with the live site's toggle.
// Posts JSON to `${NEXT_PUBLIC_SERVICE_API_URL}/api/service-requests`.
// Expected API response: { ok: true, trackingCode: string } (the backend
// pack owns the exact contract; this form also accepts `tracking_code`/`id`).
// Includes a honeypot field ("website") that real users never fill.
import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import type { Lang } from "../lib/site-data";
import {
  budgetOptions,
  serviceOptions,
  siteInfo,
  timelineOptions,
} from "../lib/site-data";
import "../app/service-request/service-request.css";

type Status = "idle" | "submitting" | "success" | "error";

const API_BASE = process.env.NEXT_PUBLIC_SERVICE_API_URL ?? "";

const copy = {
  fa: {
    name: "نام و نام خانوادگی",
    namePh: "نام شما",
    contactType: "راه تماس",
    contact: "اطلاعات تماس",
    contactPh: { email: "you@example.com", phone: "09xxxxxxxxx", telegram: "@username" },
    types: { email: "ایمیل", phone: "تلفن", telegram: "تلگرام" },
    service: "نوع خدمت یا محصول",
    servicesGroup: "خدمات",
    productsGroup: "محصولات",
    description: "توضیح درخواست",
    descriptionPh: "پروژه یا نیازتان را کوتاه توضیح دهید؛ هدف، امکانات ضروری و هر نکته‌ای که برای برآورد لازم است.",
    budget: "بودجهٔ تقریبی",
    timeline: "زمان‌بندی مدنظر",
    optional: "(اختیاری)",
    submit: "ثبت درخواست",
    submitting: "در حال ارسال…",
    error: "ارسال درخواست ناموفق بود. لطفاً دوباره تلاش کنید یا از تلگرام پیام بفرستید.",
    successTitle: "درخواست شما ثبت شد",
    successText: "کد پیگیری شما:",
    successHint: "این کد را نگه دارید. پاسخ از راه تماسی که ثبت کرده‌اید ارسال می‌شود.",
    newRequest: "ثبت درخواست جدید",
    alt: "ترجیح می‌دهید مستقیم پیام بدهید؟ تلگرام:",
  },
  en: {
    name: "Full name",
    namePh: "Your name",
    contactType: "Contact route",
    contact: "Contact details",
    contactPh: { email: "you@example.com", phone: "+98 ...", telegram: "@username" },
    types: { email: "Email", phone: "Phone", telegram: "Telegram" },
    service: "Service or product type",
    servicesGroup: "Services",
    productsGroup: "Products",
    description: "Request description",
    descriptionPh: "Briefly describe your project or need: goal, must-have features, and anything needed for an estimate.",
    budget: "Approximate budget",
    timeline: "Preferred timeline",
    optional: "(optional)",
    submit: "Submit Request",
    submitting: "Sending…",
    error: "Submission failed. Please try again or message on Telegram.",
    successTitle: "Your request was submitted",
    successText: "Your tracking code:",
    successHint: "Keep this code. The reply will be sent to the contact route you provided.",
    newRequest: "Submit another request",
    alt: "Prefer to message directly? Telegram:",
  },
} as const;

export default function ServiceRequestForm({
  initialLang = "fa",
  initialService = "",
}: {
  initialLang?: Lang;
  initialService?: string;
}) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [status, setStatus] = useState<Status>("idle");
  const [trackingCode, setTrackingCode] = useState<string>("");
  const [contactType, setContactType] = useState<"email" | "phone" | "telegram">("telegram");
  const [service, setService] = useState<string>(initialService);

  // Static-export friendly: read ?service= on the client after mount.
  useEffect(() => {
    if (initialService) return;
    const fromUrl = new URLSearchParams(window.location.search).get("service");
    if (fromUrl && serviceOptions.some((o) => o.value === fromUrl)) {
      setService(fromUrl);
    }
  }, [initialService]);

  const t = copy[lang];
  const fa = lang === "fa";

  const serviceGroups = useMemo(
    () => ({
      services: serviceOptions.filter((o) => o.group === "service"),
      products: serviceOptions.filter((o) => o.group === "product"),
    }),
    [],
  );

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");

    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? "").trim(),
      contactType,
      contact: String(fd.get("contact") ?? "").trim(),
      serviceType: String(fd.get("serviceType") ?? ""),
      description: String(fd.get("description") ?? "").trim(),
      budget: String(fd.get("budget") ?? "") || null,
      timeline: String(fd.get("timeline") ?? "") || null,
      lang,
      // Honeypot: bots fill this; humans never see it. Server must reject
      // or silently drop submissions where `website` is non-empty.
      website: String(fd.get("website") ?? ""),
      source: "mehrdadseif.ir/service-request",
    };

    try {
      const res = await fetch(`${API_BASE}/api/service-requests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: unknown = await res.json().catch(() => ({}));
      const record = (data ?? {}) as Record<string, unknown>;
      const code =
        (typeof record.trackingCode === "string" && record.trackingCode) ||
        (typeof record.tracking_code === "string" && record.tracking_code) ||
        (typeof record.id === "string" && record.id) ||
        "";
      setTrackingCode(code);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div dir={fa ? "rtl" : "ltr"}>
      <div className="sr-form-card glass">
        <div className="actions" style={{ margin: "0 0 18px" }}>
          <button
            type="button"
            className={fa ? "btn primary" : "btn ghost"}
            onClick={() => setLang("fa")}
            aria-pressed={fa}
          >
            پارسی
          </button>
          <button
            type="button"
            className={!fa ? "btn primary" : "btn ghost"}
            onClick={() => setLang("en")}
            aria-pressed={!fa}
          >
            English
          </button>
        </div>

        {status === "success" ? (
          <div className="sr-success" role="status">
            <h2>{t.successTitle}</h2>
            <p>{t.successText}</p>
            {trackingCode ? <div className="sr-tracking">{trackingCode}</div> : null}
            <p>{t.successHint}</p>
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                setStatus("idle");
                setTrackingCode("");
              }}
            >
              {t.newRequest}
            </button>
          </div>
        ) : (
          <form className="sr-form" onSubmit={onSubmit} noValidate={false}>
            <div className="sr-row">
              <div className="sr-field">
                <label htmlFor="sr-name">{t.name}</label>
                <input id="sr-name" name="name" required autoComplete="name" placeholder={t.namePh} />
              </div>
              <div className="sr-field">
                <label htmlFor="sr-contact-type">{t.contactType}</label>
                <select
                  id="sr-contact-type"
                  value={contactType}
                  onChange={(e) => setContactType(e.target.value as typeof contactType)}
                >
                  <option value="telegram">{t.types.telegram}</option>
                  <option value="email">{t.types.email}</option>
                  <option value="phone">{t.types.phone}</option>
                </select>
              </div>
            </div>

            <div className="sr-field">
              <label htmlFor="sr-contact">{t.contact}</label>
              <input
                id="sr-contact"
                name="contact"
                required
                dir="ltr"
                style={{ textAlign: "left" }}
                placeholder={t.contactPh[contactType]}
                autoComplete={contactType === "email" ? "email" : contactType === "phone" ? "tel" : "off"}
              />
            </div>

            <div className="sr-field">
              <label htmlFor="sr-service">{t.service}</label>
              <select
                id="sr-service"
                name="serviceType"
                required
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                <option value="" disabled>
                  {fa ? "انتخاب کنید" : "Select…"}
                </option>
                <optgroup label={t.servicesGroup}>
                  {serviceGroups.services.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label[lang]}
                    </option>
                  ))}
                </optgroup>
                <optgroup label={t.productsGroup}>
                  {serviceGroups.products.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label[lang]}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            <div className="sr-field">
              <label htmlFor="sr-description">{t.description}</label>
              <textarea id="sr-description" name="description" required placeholder={t.descriptionPh} />
            </div>

            <div className="sr-row">
              <div className="sr-field">
                <label htmlFor="sr-budget">
                  {t.budget} <span className="sr-optional">{t.optional}</span>
                </label>
                <select id="sr-budget" name="budget" defaultValue="">
                  {budgetOptions.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label[lang]}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sr-field">
                <label htmlFor="sr-timeline">
                  {t.timeline} <span className="sr-optional">{t.optional}</span>
                </label>
                <select id="sr-timeline" name="timeline" defaultValue="">
                  {timelineOptions.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label[lang]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Honeypot — hidden from humans, tempting for bots */}
            <div className="sr-honeypot" aria-hidden="true">
              <label htmlFor="sr-website">Website</label>
              <input id="sr-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            {status === "error" ? (
              <div className="sr-error" role="alert">
                {t.error}
              </div>
            ) : null}

            <button type="submit" className="btn primary sr-submit" disabled={status === "submitting"}>
              {status === "submitting" ? t.submitting : t.submit}
            </button>
          </form>
        )}
      </div>

      <p className="sr-alt-contact">
        {t.alt}{" "}
        <a href={siteInfo.telegram} target="_blank" rel="noopener noreferrer">
          {siteInfo.telegramHandle}
        </a>{" "}
        · <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
      </p>
    </div>
  );
}
