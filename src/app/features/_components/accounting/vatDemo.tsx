"use client";

import { useState } from "react";

const SLABS = [
  { name: "Standard rate", rate: 5, note: "Default for most goods & services" },
  { name: "Zero-rated", rate: 0, note: "Taxable at 0%" },
  { name: "Exempt", rate: 0, note: "Outside the scope of VAT" },
] as const;

const REG = {
  TRN: { label: "Tax Registration Number (TRN)", value: "100 0000 0000 0003", hint: "15 digits" },
  GSTIN: { label: "GSTIN", value: "27AAAAA0000A1Z5", hint: "15 characters" },
} as const;
type RegKey = keyof typeof REG;

const NET = 1000;
const money = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function VatDemo() {
  const [slab, setSlab] = useState(0);
  const [reg, setReg] = useState<RegKey>("TRN");
  const s = SLABS[slab];
  const vat = (NET * s.rate) / 100;

  return (
    <div>
      <p className="text-[11px] font-bold uppercase tracking-wider text-brand-gray">Company tax registration</p>
      <div className="mt-2 rounded-xl border border-brand-gray/15 p-3">
        <div className="inline-flex rounded-lg bg-brand-navy/[0.05] p-0.5" role="group" aria-label="Registration type">
          {(Object.keys(REG) as RegKey[]).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={reg === k}
              onClick={() => setReg(k)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                reg === k ? "bg-white text-brand-navy shadow-sm" : "text-brand-gray hover:text-brand-navy"
              }`}
            >
              {k}
            </button>
          ))}
        </div>
        <div className="mt-3" aria-live="polite">
          <p className="text-xs text-brand-gray">{REG[reg].label}</p>
          <p className="mt-0.5 flex flex-wrap items-baseline gap-2 text-base font-bold tracking-wide text-brand-navy">
            {REG[reg].value}
            <span className="text-[11px] font-normal text-brand-gray">{REG[reg].hint} · sample number</span>
          </p>
        </div>
      </div>

      <p className="mt-5 text-[11px] font-bold uppercase tracking-wider text-brand-gray">VAT / tax slabs</p>
      <div className="mt-2 space-y-1.5" role="radiogroup" aria-label="VAT slab">
        {SLABS.map((x, i) => (
          <button
            key={x.name}
            type="button"
            role="radio"
            aria-checked={slab === i}
            onClick={() => setSlab(i)}
            className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors ${
              slab === i ? "border-brand-navy bg-brand-navy text-white" : "border-brand-gray/20 text-brand-navy hover:border-brand-cyan"
            }`}
          >
            <span className={`text-lg font-bold ${slab === i ? "text-brand-cyan" : "text-brand-navy"}`}>
              {x.rate}%
            </span>
            <span className="text-sm font-medium">{x.name}</span>
            <span className={`ml-auto hidden text-xs sm:block ${slab === i ? "text-white/70" : "text-brand-gray"}`}>
              {x.note}
            </span>
          </button>
        ))}
      </div>

      <dl className="mt-3 space-y-1 rounded-xl bg-brand-navy/4 p-3 text-sm text-brand-navy" aria-live="polite">
        <div className="flex justify-between">
          <dt className="text-brand-gray">Invoice amount</dt>
          <dd>AED {money(NET)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-brand-gray">
            VAT · {s.name} ({s.rate}%)
          </dt>
          <dd>AED {money(vat)}</dd>
        </div>
        <div className="flex justify-between border-t border-brand-gray/20 pt-1 font-bold">
          <dt>Total</dt>
          <dd>AED {money(NET + vat)}</dd>
        </div>
      </dl>
    </div>
  );
}