"use client";

import { useState } from "react";

const YEARS = {
  "2026": { sales: 4126500, purchases: 2874200 },
  "2025": { sales: 3580000, purchases: 2510000 },
  "2024": { sales: 2940000, purchases: 2060000 },
} as const;
type Year = keyof typeof YEARS;

// Sample daily run-rate used only to illustrate custom ranges
const SALES_PER_DAY = 11300;
const PURCHASES_PER_DAY = 7875;

const OPTIONS = ["2026", "2025", "2024", "Custom"] as const;
type Option = (typeof OPTIONS)[number];

const fmt = (n: number) => n.toLocaleString("en-US");
const DAY = 86400000;

function parse(d: string) {
  const t = Date.parse(d + "T00:00:00Z");
  return Number.isNaN(t) ? null : t;
}
function label(d: string) {
  const t = parse(d);
  return t === null
    ? "—"
    : new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

export default function FyDemo() {
  const [opt, setOpt] = useState<Option>("2026");
  const [from, setFrom] = useState("2026-04-01");
  const [to, setTo] = useState("2026-06-30");

  let range = "";
  let sales = 0;
  let purchases = 0;
  let error = "";

  if (opt === "Custom") {
    const a = parse(from);
    const b = parse(to);
    if (a === null || b === null) error = "Pick a start and end date.";
    else if (a > b) error = "The start date must be on or before the end date.";
    else {
      const days = Math.round((b - a) / DAY) + 1;
      sales = days * SALES_PER_DAY;
      purchases = days * PURCHASES_PER_DAY;
      range = `${label(from)} – ${label(to)} · ${days} days`;
    }
  } else {
    sales = YEARS[opt as Year].sales;
    purchases = YEARS[opt as Year].purchases;
    range = `1 Jan ${opt} – 31 Dec ${opt}`;
  }

  const outVat = Math.round(sales * 0.05);
  const inVat = Math.round(purchases * 0.05);

  const stats = [
    { label: "Sales", value: sales },
    { label: "Purchases", value: purchases },
    { label: "Output VAT", value: outVat },
    { label: "Input VAT", value: inVat },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        <span className="mr-1 font-medium text-brand-gray">Period</span>
        {OPTIONS.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={opt === o}
            onClick={() => setOpt(o)}
            className={`rounded-full border px-3 py-1 transition-colors ${
              opt === o
                ? "border-brand-navy bg-brand-navy text-white"
                : "border-brand-gray/25 text-brand-gray hover:border-brand-cyan hover:text-brand-navy"
            }`}
          >
            {o === "Custom" ? "Custom range" : o}
          </button>
        ))}
        {opt === "2026" && (
          <span className="ml-auto rounded-full bg-brand-cyan/15 px-2.5 py-1 text-[11px] font-medium text-brand-navy">
            Default · calendar year
          </span>
        )}
      </div>

      {opt === "Custom" && (
        <div className="mt-3 grid grid-cols-2 gap-3">
          <label className="block text-xs text-brand-gray">
            From
            <input
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="mt-1 w-full rounded-lg border border-brand-gray/25 px-3 py-1.5 text-sm text-brand-navy outline-none focus:border-brand-cyan"
            />
          </label>
          <label className="block text-xs text-brand-gray">
            To
            <input
              type="date"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="mt-1 w-full rounded-lg border border-brand-gray/25 px-3 py-1.5 text-sm text-brand-navy outline-none focus:border-brand-cyan"
            />
          </label>
        </div>
      )}

      <div className="mt-4" aria-live="polite">
        {error ? (
          <p className="rounded-xl bg-red-50 px-3 py-3 text-sm text-red-700">{error}</p>
        ) : (
          <>
            <p className="text-sm font-bold text-brand-navy">{range}</p>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {stats.map((s) => (
                <div key={s.label} className="rounded-xl border border-brand-gray/15 p-3">
                  <p className="text-xs text-brand-gray">{s.label}</p>
                  <p className="mt-1 text-lg font-bold text-brand-navy">AED {fmt(s.value)}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between rounded-xl bg-brand-navy px-4 py-3 text-white">
              <span className="text-sm">VAT payable for the period</span>
              <span className="text-lg font-bold">AED {fmt(outVat - inVat)}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}