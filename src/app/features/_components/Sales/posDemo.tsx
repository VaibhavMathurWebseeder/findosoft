"use client";

import { useState } from "react";

type Line = { name: string; qty: number; price: number };
type Bill = {
  tab: string;
  no: string;
  mobile: string;
  customer: string;
  lines: Line[];
  method: string;
  paid: number;
};

const VAT_RATE = 0.05;

const BILLS: Bill[] = [
  {
    tab: "Bill 1",
    no: "POS-0457",
    mobile: "050 123 4567",
    customer: "Fatima Khan",
    lines: [
      { name: "Basmati Rice 5kg", qty: 2, price: 24.0 },
      { name: "Sunflower Oil 1.8L", qty: 1, price: 14.5 },
      { name: "Tea 100 Bags", qty: 3, price: 8.5 },
    ],
    method: "Cash",
    paid: 50,
  },
  {
    tab: "Bill 2",
    no: "POS-0458",
    mobile: "055 987 6543",
    customer: "Omar Saeed",
    lines: [
      { name: "Sugar 2kg", qty: 2, price: 7.25 },
      { name: "Tea 100 Bags", qty: 1, price: 8.5 },
    ],
    method: "Card",
    paid: 24.15,
  },
];

const money = (n: number) => n.toFixed(2);

const r2 = (n: number) => Math.round(n * 100) / 100;

function totals(b: Bill) {
  const sub = r2(b.lines.reduce((s, l) => s + l.qty * l.price, 0));
  const vat = r2(sub * VAT_RATE);
  const total = r2(sub + vat);
  return { sub, vat, total, balance: r2(Math.max(total - b.paid, 0)) };
}

export default function PosDemo() {
  const [i, setI] = useState(0);
  const b = BILLS[i];
  const t = totals(b);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-1.5 text-xs" role="tablist" aria-label="Open bills">
        {BILLS.map((x, idx) => (
          <button
            key={x.tab}
            role="tab"
            type="button"
            aria-selected={i === idx}
            onClick={() => setI(idx)}
            className={`rounded-t-lg border px-3 py-1.5 font-medium transition-colors ${
              i === idx
                ? "border-brand-navy bg-brand-navy text-white"
                : "border-brand-gray/25 text-brand-gray hover:border-brand-cyan hover:text-brand-navy"
            }`}
          >
            {x.tab}
          </button>
        ))}
        <span className="rounded-lg border border-dashed border-brand-gray/30 px-2.5 py-1.5 text-brand-gray">
          + New bill
        </span>
      </div>

      <div className="grid gap-4 border-t border-brand-gray/15 pt-4 md:grid-cols-[minmax(0,1fr)_14rem]">
        {/* Checkout */}
        <div className="min-w-0" aria-live="polite">
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-brand-cyan/40 bg-brand-cyan/5 px-3 py-2 text-xs">
            <span className="text-brand-gray">Customer mobile</span>
            <span className="font-bold text-brand-navy">{b.mobile}</span>
            <span className="ml-auto rounded-full bg-white px-2.5 py-0.5 font-medium text-brand-navy">
              {b.customer}
            </span>
          </div>

          <table className="mt-3 w-full text-left text-xs">
            <thead className="text-brand-gray">
              <tr>
                <th className="py-1.5 font-medium">Item</th>
                <th className="py-1.5 text-right font-medium">Qty</th>
                <th className="py-1.5 text-right font-medium">Price</th>
                <th className="py-1.5 text-right font-medium">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-gray/10 text-brand-navy">
              {b.lines.map((l) => (
                <tr key={l.name}>
                  <td className="py-2">{l.name}</td>
                  <td className="py-2 text-right">{l.qty}</td>
                  <td className="py-2 text-right">{money(l.price)}</td>
                  <td className="py-2 text-right font-medium">{money(l.qty * l.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <dl className="mt-3 space-y-1 border-t border-brand-gray/15 pt-3 text-xs text-brand-navy">
            <div className="flex justify-between">
              <dt className="text-brand-gray">VAT 5%</dt>
              <dd>{money(t.vat)}</dd>
            </div>
            <div className="flex justify-between text-sm font-bold">
              <dt>Total</dt>
              <dd>AED {money(t.total)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-brand-gray">Paid ({b.method})</dt>
              <dd>{money(b.paid)}</dd>
            </div>
            <div className="flex justify-between font-bold">
              <dt className={t.balance > 0 ? "text-amber-700" : "text-emerald-700"}>
                {t.balance > 0 ? "Balance due" : "Fully paid"}
              </dt>
              <dd className={t.balance > 0 ? "text-amber-700" : "text-emerald-700"}>{money(t.balance)}</dd>
            </div>
          </dl>
        </div>

        {/* Thermal receipt */}
        <div className="mx-auto w-full max-w-[14rem] self-start rounded-md border border-brand-gray/20 bg-brand-navy/[0.02] p-3 font-mono text-[11px] leading-5 text-brand-navy">
          <p className="text-center font-bold">findoSoft Demo Mart</p>
          <p className="text-center text-brand-gray">Bill {b.no}</p>
          <div className="my-1.5 border-t border-dashed border-brand-gray/40" />
          {b.lines.map((l) => (
            <div key={l.name} className="flex justify-between gap-2">
              <span className="truncate">
                {l.qty}x {l.name}
              </span>
              <span>{money(l.qty * l.price)}</span>
            </div>
          ))}
          <div className="my-1.5 border-t border-dashed border-brand-gray/40" />
          <div className="flex justify-between">
            <span>VAT 5%</span>
            <span>{money(t.vat)}</span>
          </div>
          <div className="flex justify-between font-bold">
            <span>TOTAL</span>
            <span>{money(t.total)}</span>
          </div>
          <div className="flex justify-between">
            <span>Paid</span>
            <span>{money(b.paid)}</span>
          </div>
          <div className="flex justify-between">
            <span>Balance</span>
            <span>{money(t.balance)}</span>
          </div>
          <div className="my-1.5 border-t border-dashed border-brand-gray/40" />
          <p className="text-center text-brand-gray">Thank you!</p>
        </div>
      </div>
    </div>
  );
}