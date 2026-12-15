"use client";

import { useState } from "react";

type Account = { code: string; name: string; balance: number; kind?: "Cash" | "Bank" };
type Group = { code: string; name: string; custom?: boolean; accounts: Account[] };

const GROUPS: Group[] = [
  {
    code: "1000",
    name: "Assets",
    accounts: [
      { code: "1001", name: "Cash in Hand", balance: 12400, kind: "Cash" },
      { code: "1002", name: "Emirates NBD · Current", balance: 184300, kind: "Bank" },
      { code: "1003", name: "Mashreq · Savings", balance: 96500, kind: "Bank" },
      { code: "1100", name: "Accounts Receivable", balance: 126400 },
      { code: "1200", name: "Inventory", balance: 612000 },
    ],
  },
  {
    code: "2000",
    name: "Liabilities",
    accounts: [
      { code: "2001", name: "Accounts Payable", balance: 74500 },
      { code: "2100", name: "VAT Payable", balance: 62615 },
    ],
  },
  {
    code: "4000",
    name: "Income",
    accounts: [
      { code: "4001", name: "Sales · B2B", balance: 318400 },
      { code: "4002", name: "Sales · B2C", balance: 163900 },
    ],
  },
  {
    code: "5000",
    name: "Expenses",
    accounts: [
      { code: "5001", name: "Cost of Goods Sold", balance: 322000 },
      { code: "5100", name: "Rent", balance: 18000 },
    ],
  },
  {
    code: "5500",
    name: "Logistics",
    custom: true,
    accounts: [
      { code: "5501", name: "Fuel", balance: 4200 },
      { code: "5502", name: "Vehicle Maintenance", balance: 2650 },
    ],
  },
];

const fmt = (n: number) => n.toLocaleString("en-US");
const liquid = GROUPS.flatMap((g) => g.accounts).filter((a) => a.kind);

export default function CoaDemo() {
  const [open, setOpen] = useState<string[]>(["1000", "5500"]);
  const toggle = (code: string) =>
    setOpen((o) => (o.includes(code) ? o.filter((c) => c !== code) : [...o, code]));

  return (
    <div>
      <p className="text-[11px] font-bold uppercase tracking-wider text-brand-gray">Chart of Accounts</p>
      <ul className="mt-2 divide-y divide-brand-gray/10 rounded-xl border border-brand-gray/15">
        {GROUPS.map((g) => {
          const isOpen = open.includes(g.code);
          return (
            <li key={g.code}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggle(g.code)}
                className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-sm font-bold text-brand-navy transition-colors hover:bg-brand-navy/[0.03]"
              >
                <svg
                  className={`h-3.5 w-3.5 shrink-0 text-brand-gray transition-transform ${isOpen ? "rotate-90" : ""}`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M7 4l7 6-7 6V4z" />
                </svg>
                <span className="text-xs font-medium text-brand-gray">{g.code}</span>
                {g.name}
                {g.custom && (
                  <span className="rounded-full bg-brand-cyan/15 px-2 py-0.5 text-[10px] font-medium text-brand-navy">
                    Custom group
                  </span>
                )}
                <span className="ml-auto text-xs font-normal text-brand-gray">{g.accounts.length} ledgers</span>
              </button>
              {isOpen && (
                <ul className="bg-brand-navy/[0.02] pb-1">
                  {g.accounts.map((a) => (
                    <li key={a.code} className="flex items-center gap-2 py-1.5 pl-10 pr-3 text-xs text-brand-navy">
                      <span className="text-brand-gray">{a.code}</span>
                      {a.name}
                      <span className="ml-auto font-medium">AED {fmt(a.balance)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>

      <p className="mt-5 text-[11px] font-bold uppercase tracking-wider text-brand-gray">Bank &amp; Cash accounts</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-3">
        {liquid.map((a) => (
          <div key={a.code} className="rounded-xl border border-brand-gray/15 p-3">
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                a.kind === "Cash" ? "bg-amber-50 text-amber-700" : "bg-brand-cyan/15 text-brand-navy"
              }`}
            >
              {a.kind}
            </span>
            <p className="mt-2 text-xs text-brand-gray">{a.name}</p>
            <p className="text-sm font-bold text-brand-navy">AED {fmt(a.balance)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}