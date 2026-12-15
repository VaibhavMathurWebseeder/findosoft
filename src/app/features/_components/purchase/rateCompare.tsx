"use client";

import { useState } from "react";

const ITEMS = [
  {
    name: "Basmati Rice 5kg",
    qty: 500,
    quotes: [
      { vendor: "Gulf Agro Supplies", rate: 18.5, lead: "2 days" },
      { vendor: "Al Khaleej Trading", rate: 18.9, lead: "1 day" },
      { vendor: "Sunrise Foods", rate: 19.2, lead: "3 days" },
    ],
  },
  {
    name: "Sunflower Oil 1.8L",
    qty: 300,
    quotes: [
      { vendor: "Sunrise Foods", rate: 11.2, lead: "3 days" },
      { vendor: "Gulf Agro Supplies", rate: 11.65, lead: "2 days" },
      { vendor: "Al Khaleej Trading", rate: 11.4, lead: "1 day" },
    ],
  },
  {
    name: "Sugar 2kg",
    qty: 400,
    quotes: [
      { vendor: "Al Khaleej Trading", rate: 5.4, lead: "1 day" },
      { vendor: "Gulf Agro Supplies", rate: 5.55, lead: "2 days" },
      { vendor: "Sunrise Foods", rate: 5.6, lead: "3 days" },
    ],
  },
] as const;

const money = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function RateCompare() {
  const [i, setI] = useState(0);
  const item = ITEMS[i];
  const sorted = [...item.quotes].sort((a, b) => a.rate - b.rate);
  const best = sorted[0];
  const worst = sorted[sorted.length - 1];
  const saving = (worst.rate - best.rate) * item.qty;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        <span className="mr-1 font-medium text-brand-gray">Item</span>
        {ITEMS.map((it, idx) => (
          <button
            key={it.name}
            type="button"
            aria-pressed={i === idx}
            onClick={() => setI(idx)}
            className={`rounded-full border px-2.5 py-1 transition-colors ${
              i === idx
                ? "border-brand-navy bg-brand-navy text-white"
                : "border-brand-gray/25 text-brand-gray hover:border-brand-cyan hover:text-brand-navy"
            }`}
          >
            {it.name}
          </button>
        ))}
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-brand-gray/15" aria-live="polite">
        <table className="w-full text-left text-xs">
          <thead className="bg-brand-navy/[0.04] text-brand-gray">
            <tr>
              {["Vendor", "Rate / unit", "Lead time", `Total · ${item.qty} units`].map((h) => (
                <th key={h} className="whitespace-nowrap px-2.5 py-2 font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-gray/10 text-brand-navy">
            {sorted.map((q, idx) => (
              <tr key={q.vendor} className={idx === 0 ? "bg-emerald-50/60" : ""}>
                <td className="whitespace-nowrap px-2.5 py-2.5 font-medium">
                  {q.vendor}
                  {idx === 0 && (
                    <span className="ml-2 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-medium text-white">
                      Best rate
                    </span>
                  )}
                </td>
                <td className="whitespace-nowrap px-2.5 py-2.5">AED {money(q.rate)}</td>
                <td className="whitespace-nowrap px-2.5 py-2.5">{q.lead}</td>
                <td className="whitespace-nowrap px-2.5 py-2.5 font-medium">AED {money(q.rate * item.qty)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/60 px-3 py-2.5 text-xs text-brand-navy">
        <p>
          Buying from <span className="font-bold">{best.vendor}</span> saves{" "}
          <span className="font-bold text-emerald-700">AED {money(saving)}</span> vs the highest quote.
        </p>
        <span className="rounded-lg bg-brand-navy px-3 py-1.5 font-bold text-white">Create PO from best quote</span>
      </div>
    </div>
  );
}