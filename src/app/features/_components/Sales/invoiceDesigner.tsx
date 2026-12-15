"use client";

import { useState } from "react";

const TEMPLATES = [
  "Modern Banner",
  "Classic Corporate",
  "Clean Minimalist",
  "Compact Thermal",
] as const;
type Template = (typeof TEMPLATES)[number];

const LINES = [
  { name: "Basmati Rice 5kg", qty: 10, price: 24.0 },
  { name: "Sunflower Oil 1.8L", qty: 12, price: 14.5 },
];
const SUB = LINES.reduce((s, l) => s + l.qty * l.price, 0); // 414
const VAT = Math.round(SUB * 5) / 100; // 20.70
const TOTAL = SUB + VAT;
const money = (n: number) => n.toFixed(2);

function Toggle({
  label,
  on,
  onChange,
}: {
  label: string;
  on: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className="flex w-full items-center justify-between gap-3 rounded-lg border border-brand-gray/20 px-3 py-2 text-left text-sm text-brand-navy transition-colors hover:border-brand-cyan"
    >
      {label}
      <span
        className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${on ? "bg-brand-navy" : "bg-brand-gray/30"}`}
      >
        <span
          className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${on ? "left-[1.1rem]" : "left-0.5"}`}
        />
      </span>
    </button>
  );
}

function Preview({
  template,
  logo,
  signature,
  prefix,
  terms,
}: {
  template: Template;
  logo: boolean;
  signature: boolean;
  prefix: string;
  terms: string;
}) {
  const thermal = template === "Compact Thermal";
  const banner = template === "Modern Banner";
  const classic = template === "Classic Corporate";
  const minimal = template === "Clean Minimalist";

  const body = thermal ? "font-mono text-[11px]" : "text-xs";

  return (
    <div
      className={`mx-auto w-full rounded-md border bg-white text-brand-navy shadow-sm ${body} ${
        thermal
          ? "max-w-[15rem] border-dashed border-brand-gray/40 p-3"
          : "max-w-md"
      } ${classic ? "border-2 border-brand-navy" : "border-brand-gray/20"}`}
    >
      {/* Header */}
      <div
        className={
          banner
            ? "flex items-center justify-between bg-brand-navy px-4 py-3 text-white"
            : classic
              ? "border-b-2 border-brand-navy px-4 py-3 text-center"
              : minimal
                ? "px-4 pt-4"
                : "text-center"
        }
      >
        <div
          className={`flex items-center gap-2 ${classic || thermal ? "justify-center" : ""}`}
        >
          {logo && (
            <span
              className={`flex h-8 w-8 items-center justify-center rounded text-[10px] font-bold ${
                banner ? "bg-white text-brand-navy" : "bg-brand-navy text-white"
              }`}
            >
              LOGO
            </span>
          )}
          <span
            className={`font-bold ${classic ? "font-serif text-base" : "text-sm"}`}
          >
            Your Company LLC
          </span>
        </div>
        <div
          className={
            banner ? "text-right" : classic ? "mt-1" : "mt-1 text-brand-gray"
          }
        >
          <p className={`font-bold ${banner ? "" : "text-brand-navy"}`}>
            TAX INVOICE
          </p>
          <p className={banner ? "text-white/80" : "text-brand-gray"}>
            {prefix || "INV-"}1043
          </p>
        </div>
      </div>

      <div className={thermal ? "mt-2" : "px-4 py-3"}>
        <p className="text-brand-gray">
          Bill to:{" "}
          <span className="font-medium text-brand-navy">Al Noor Trading</span>
        </p>

        <table className="mt-2 w-full text-left">
          <thead
            className={
              thermal
                ? "border-y border-dashed border-brand-gray/40"
                : "border-b border-brand-gray/25 text-brand-gray"
            }
          >
            <tr>
              <th className="py-1 font-medium">Item</th>
              <th className="py-1 text-right font-medium">Qty</th>
              <th className="py-1 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            {LINES.map((l) => (
              <tr key={l.name}>
                <td className="py-1">{l.name}</td>
                <td className="py-1 text-right">{l.qty}</td>
                <td className="py-1 text-right">{money(l.qty * l.price)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div
          className={`mt-2 space-y-0.5 text-right ${thermal ? "border-t border-dashed border-brand-gray/40 pt-1" : ""}`}
        >
          <p className="text-brand-gray">VAT 5%: {money(VAT)}</p>
          <p className={`font-bold ${classic ? "font-serif" : ""}`}>
            Total: AED {money(TOTAL)}
          </p>
        </div>

        {terms.trim() && (
          <p className="mt-3 border-t border-brand-gray/20 pt-2 text-[10px] leading-4 text-brand-gray">
            Terms: {terms}
          </p>
        )}

        {signature && (
          <div className="mt-4 flex justify-end">
            <div className="w-32 text-center">
              <svg
                viewBox="0 0 100 24"
                className="h-6 w-full text-brand-navy"
                fill="none"
                aria-hidden
              >
                <path
                  d="M4 18c8-14 14-14 10-2s6 4 12-6c4-6 6 6 12 2s8-10 12-2 8 4 14-4 8 6 20 2"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
              <p className="border-t border-brand-gray/40 pt-0.5 text-[10px] text-brand-gray">
                Authorized Signature
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function InvoiceDesigner() {
  const [template, setTemplate] = useState<Template>("Modern Banner");
  const [logo, setLogo] = useState(true);
  const [signature, setSignature] = useState(true);
  const [prefix, setPrefix] = useState("INV-");
  const [terms, setTerms] = useState(
    "Payment due within 15 days of invoice date.",
  );

  return (
    <div className="grid gap-5 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
      <div className="space-y-4">
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-brand-gray">
            Template
          </p>
          <div
            className="grid grid-cols-2 gap-1.5 md:grid-cols-1"
            role="radiogroup"
            aria-label="Invoice template"
          >
            {TEMPLATES.map((t) => (
              <button
                key={t}
                type="button"
                role="radio"
                aria-checked={template === t}
                onClick={() => setTemplate(t)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                  template === t
                    ? "border-brand-navy bg-brand-navy text-white"
                    : "border-brand-gray/25 text-brand-navy hover:border-brand-cyan"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <Toggle label="Company logo" on={logo} onChange={setLogo} />
          <Toggle
            label="Authorized signature"
            on={signature}
            onChange={setSignature}
          />
        </div>

        <div className="space-y-2">
          <label className="block text-xs text-brand-gray">
            Invoice prefix
            <input
              value={prefix}
              maxLength={8}
              onChange={(e) => setPrefix(e.target.value.toUpperCase())}
              className="mt-1 w-full rounded-lg border border-brand-gray/25 px-3 py-1.5 text-sm text-brand-navy outline-none focus:border-brand-cyan"
            />
          </label>
          <label className="block text-xs text-brand-gray">
            Terms
            <textarea
              value={terms}
              maxLength={120}
              rows={3}
              onChange={(e) => setTerms(e.target.value)}
              className="mt-1 w-full resize-none rounded-lg border border-brand-gray/25 px-3 py-1.5 text-sm text-brand-navy outline-none focus:border-brand-cyan"
            />
          </label>
        </div>
      </div>

      <div
        className="rounded-xl bg-brand-navy/[0.04] p-3 sm:p-4"
        aria-live="polite"
      >
        <Preview
          template={template}
          logo={logo}
          signature={signature}
          prefix={prefix}
          terms={terms}
        />
      </div>
    </div>
  );
}
