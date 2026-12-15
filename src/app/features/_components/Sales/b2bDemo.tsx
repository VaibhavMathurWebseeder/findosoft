"use client";

import { useState } from "react";

const DOCS = [
  { no: "INV-1042", type: "Tax Invoice", customer: "Al Noor Trading", due: "26 Dec", amount: "AED 8,400", status: "Paid" },
  { no: "INV-1041", type: "Tax Invoice", customer: "Gulf Fresh Foods", due: "20 Dec", amount: "AED 3,150", status: "Due" },
  { no: "PRO-0215", type: "Proforma", customer: "Desert Rose Retail", due: "30 Dec", amount: "AED 12,980", status: "Due" },
  { no: "INV-1039", type: "Tax Invoice", customer: "Al Noor Trading", due: "28 Dec", amount: "AED 5,720", status: "Partial" },
  { no: "INV-1034", type: "Tax Invoice", customer: "Marina Mini Mart", due: "05 Dec", amount: "AED 1,260", status: "Overdue" },
  { no: "SR-0012", type: "Sales Return", customer: "Gulf Fresh Foods", due: "—", amount: "− AED 640", status: "Paid" },
] as const;

const TYPES = ["All", "Tax Invoice", "Proforma", "Sales Return"] as const;
const STATUSES = ["All", "Paid", "Partial", "Due", "Overdue"] as const;

const statusStyle: Record<string, string> = {
  Paid: "bg-emerald-50 text-emerald-700",
  Partial: "bg-brand-cyan/15 text-brand-navy",
  Due: "bg-amber-50 text-amber-700",
  Overdue: "bg-red-50 text-red-700",
};

function Pills<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-xs">
      <span className="mr-1 w-12 font-medium text-brand-gray">{label}</span>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={value === o}
          onClick={() => onChange(o)}
          className={`rounded-full border px-2.5 py-1 transition-colors ${
            value === o
              ? "border-brand-navy bg-brand-navy text-white"
              : "border-brand-gray/25 text-brand-gray hover:border-brand-cyan hover:text-brand-navy"
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export default function B2bDemo() {
  const [type, setType] = useState<(typeof TYPES)[number]>("All");
  const [status, setStatus] = useState<(typeof STATUSES)[number]>("All");

  const rows = DOCS.filter(
    (d) => (type === "All" || d.type === type) && (status === "All" || d.status === status),
  );

  return (
    <div>
      <div className="space-y-2">
        <Pills label="Type" options={TYPES} value={type} onChange={setType} />
        <Pills label="Status" options={STATUSES} value={status} onChange={setStatus} />
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-brand-gray/15">
        <table className="w-full text-left text-xs">
          <thead className="bg-brand-navy/[0.04] text-brand-gray">
            <tr>
              {["Document", "Type", "Customer", "Due date", "Amount", "Status"].map((h) => (
                <th key={h} className="whitespace-nowrap px-2.5 py-2 font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-gray/10 text-brand-navy">
            {rows.map((d) => (
              <tr key={d.no}>
                <td className="whitespace-nowrap px-2.5 py-2.5 font-bold">{d.no}</td>
                <td className="whitespace-nowrap px-2.5 py-2.5">{d.type}</td>
                <td className="whitespace-nowrap px-2.5 py-2.5">{d.customer}</td>
                <td className="whitespace-nowrap px-2.5 py-2.5">{d.due}</td>
                <td className="whitespace-nowrap px-2.5 py-2.5">{d.amount}</td>
                <td className="whitespace-nowrap px-2.5 py-2.5">
                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${statusStyle[d.status]}`}>
                    {d.status}
                  </span>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-3 py-6 text-center text-brand-gray">
                  No documents match these filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="mt-3 text-xs text-brand-gray">
        Record a payment against any invoice and its status updates from Due to Partial to Paid.
      </p>
    </div>
  );
}