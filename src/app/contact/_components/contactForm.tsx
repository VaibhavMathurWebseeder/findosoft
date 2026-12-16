"use client";

import { useState, type FormEvent } from "react";

// TODO: keep in sync with the footer / contact channels
const SUPPORT_EMAIL = "support@findosoft.com";

const INQUIRY_TYPES = ["Sales & Demo", "Free Trial Help", "Support", "Partnership"] as const;

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-1.5 block w-full rounded-lg border border-brand-gray/30 bg-white px-3.5 py-2.5 text-base text-brand-navy placeholder:text-brand-gray/60 outline-none transition-colors focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan/30";
const label = "block text-sm font-medium text-brand-navy";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <h2 className="text-xl font-bold text-emerald-800">Message sent</h2>
        <p className="mt-2 text-sm leading-6 text-emerald-800/90">
          Thanks for getting in touch. We have received your message.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 rounded-lg border border-emerald-700 px-4 py-2 text-sm font-medium text-emerald-800 transition-colors hover:bg-emerald-100"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      aria-label="Contact form"
      className="rounded-2xl border border-brand-gray/20 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className={label}>
            Name <span className="text-red-600">*</span>
          </label>
          <input id="c-name" name="name" required maxLength={100} autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="c-company" className={label}>
            Company Name
          </label>
          <input id="c-company" name="company" maxLength={100} autoComplete="organization" className={field} />
        </div>
        <div>
          <label htmlFor="c-email" className={label}>
            Email <span className="text-red-600">*</span>
          </label>
          <input
            id="c-email"
            name="email"
            type="email"
            required
            maxLength={150}
            autoComplete="email"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="c-phone" className={label}>
            Phone / WhatsApp
          </label>
          <input id="c-phone" name="phone" type="tel" maxLength={30} autoComplete="tel" className={field} />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="c-type" className={label}>
          Inquiry Type <span className="text-red-600">*</span>
        </label>
        <select id="c-type" name="inquiryType" required defaultValue="" className={field}>
          <option value="" disabled>
            Select an inquiry type
          </option>
          {INQUIRY_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label htmlFor="c-message" className={label}>
          Message <span className="text-red-600">*</span>
        </label>
        <textarea id="c-message" name="message" required rows={5} maxLength={2000} className={`${field} resize-y`} />
      </div>

      {/* Honeypot: hidden from people, bots tend to fill it */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="c-website">Website</label>
        <input id="c-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center justify-center rounded-lg bg-brand-navy px-6 py-3 text-base font-bold text-white transition-colors hover:bg-brand-navy/90 disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p className="text-xs text-brand-gray">
          <span className="text-red-600">*</span> Required
        </p>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          We could not send your message. Please email us at{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="font-bold underline">
            {SUPPORT_EMAIL}
          </a>{" "}
          instead.
        </p>
      )}
    </form>
  );
}