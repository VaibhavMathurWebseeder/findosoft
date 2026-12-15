"use client";

import { useState } from "react";

const PARTIES = {
  Customers: {
    name: "Al Noor Trading",
    meta: "Outstanding AED 12,400",
    history: ["INV-1042 · AED 8,400 · Paid", "INV-1039 · AED 5,720 · Partial", "Receipt RC-310 · AED 4,000"],
  },
  Vendors: {
    name: "Gulf Agro Supplies",
    meta: "Payable AED 6,200",
    history: ["PO-0087 · AED 22,400 · Received", "Bill PB-0112 · AED 22,400 · Paid", "Return PR-0009 · AED 640"],
  },
  Manufacturers: {
    name: "Sunrise Foods",
    meta: "14 products",
    history: ["Sunflower Oil 1.8L · 186 sold", "Batch B-2301 intake · 480 units", "Batch B-2317 intake · 600 units"],
  },
} as const;
type Kind = keyof typeof PARTIES;

export default function PartiesDemo() {
  const [kind, setKind] = useState<Kind>("Customers");
  const p = PARTIES[kind];

  return (
    <div>
      <div className="inline-flex rounded-lg bg-brand-navy/[0.05] p-0.5" role="group" aria-label="Party type">
        {(Object.keys(PARTIES) as Kind[]).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={kind === k}
            onClick={() => setKind(k)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              kind === k ? "bg-white text-brand-navy shadow-sm" : "text-brand-gray hover:text-brand-navy"
            }`}
          >
            {k}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-brand-gray/15 p-4" aria-live="polite">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-brand-gray">{kind.slice(0, -1)} detail</p>
            <p className="mt-1 text-lg font-bold text-brand-navy">{p.name}</p>
          </div>
          <span className="rounded-full bg-brand-cyan/15 px-3 py-1 text-xs font-medium text-brand-navy">{p.meta}</span>
        </div>

        <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-brand-gray">Transaction history</p>
        <ul className="mt-2 space-y-2">
          {p.history.map((h) => (
            <li key={h} className="flex items-center gap-2 text-sm text-brand-navy">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-cyan" />
              {h}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}