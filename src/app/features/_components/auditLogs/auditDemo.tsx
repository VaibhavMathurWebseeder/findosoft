"use client";

import { useState } from "react";

type Group = "Create" | "Update" | "Delete" | "Stock" | "Settings" | "Export";

type Entry = {
  id: string;
  time: string;
  user: string;
  action: string;
  group: Group;
  module: string;
  target: string;
  before: Record<string, unknown> | null;
  after: Record<string, unknown> | null;
};

const ENTRIES: Entry[] = [
  {
    id: "LOG-4821", time: "Today 10:42", user: "Aisha", action: "Create", group: "Create", module: "Sales",
    target: "Sales Invoice INV-1042",
    before: null,
    after: { customer: "Al Noor Trading", subtotal: 8000, vat: 400, total: 8400, status: "Paid" },
  },
  {
    id: "LOG-4820", time: "Today 10:15", user: "Rahul", action: "Update", group: "Update", module: "Inventory",
    target: "Item OL-1802 · selling price",
    before: { sellingPrice: 14.0 },
    after: { sellingPrice: 14.5 },
  },
  {
    id: "LOG-4819", time: "Today 09:58", user: "Omar", action: "Stock intake", group: "Stock", module: "Inventory",
    target: "Batch B-2317 · +600 units",
    before: { batch: "B-2317", qty: 0 },
    after: { batch: "B-2317", qty: 600, mfgDate: "2026-08-15", expiryDate: "2027-08-14" },
  },
  {
    id: "LOG-4818", time: "Today 09:30", user: "Omar", action: "Stock adjustment", group: "Stock", module: "Inventory",
    target: "OL-1802 · batch B-2288 · −4 units",
    before: { batch: "B-2288", qty: 100 },
    after: { batch: "B-2288", qty: 96, reason: "Damaged in storage" },
  },
  {
    id: "LOG-4817", time: "Today 09:12", user: "Rahul", action: "Delete", group: "Delete", module: "Purchases",
    target: "Draft PO-0089",
    before: { vendor: "Sunrise Foods", status: "Draft", total: 5200 },
    after: null,
  },
  {
    id: "LOG-4812", time: "Yesterday 17:40", user: "Rahul", action: "Settings change", group: "Settings", module: "Settings",
    target: "Default invoice template",
    before: { invoiceTemplate: "Classic Corporate" },
    after: { invoiceTemplate: "Modern Banner" },
  },
  {
    id: "LOG-4809", time: "Yesterday 16:05", user: "Aisha", action: "CSV export", group: "Export", module: "Sales",
    target: "Sales invoices · December",
    before: null,
    after: { format: "csv", rows: 214, filters: { month: "2026-12" } },
  },
  {
    id: "LOG-4806", time: "Yesterday 15:20", user: "Aisha", action: "Print export", group: "Export", module: "Sales",
    target: "Invoice INV-1041",
    before: null,
    after: { format: "print", template: "Modern Banner", copies: 1 },
  },
];

const GROUPS = ["All", "Create", "Update", "Delete", "Stock", "Settings", "Export"] as const;
const MODULES = ["All modules", ...Array.from(new Set(ENTRIES.map((e) => e.module)))];
const USERS = ["All users", ...Array.from(new Set(ENTRIES.map((e) => e.user)))];

const tone: Record<Group, string> = {
  Create: "bg-emerald-50 text-emerald-700",
  Update: "bg-brand-cyan/15 text-brand-navy",
  Delete: "bg-red-50 text-red-700",
  Stock: "bg-amber-50 text-amber-700",
  Settings: "bg-brand-navy/10 text-brand-navy",
  Export: "bg-brand-gray/15 text-brand-gray",
};

const selectCls =
  "rounded-lg border border-brand-gray/25 bg-white px-2.5 py-1.5 text-xs text-brand-navy outline-none focus:border-brand-cyan";

export default function AuditDemo() {
  const [group, setGroup] = useState<(typeof GROUPS)[number]>("All");
  const [module, setModule] = useState(MODULES[0]);
  const [user, setUser] = useState(USERS[0]);
  const [q, setQ] = useState("");
  const [selId, setSelId] = useState(ENTRIES[0].id);

  const rows = ENTRIES.filter(
    (e) =>
      (group === "All" || e.group === group) &&
      (module === MODULES[0] || e.module === module) &&
      (user === USERS[0] || e.user === user) &&
      (!q.trim() || `${e.target} ${e.action} ${e.user}`.toLowerCase().includes(q.trim().toLowerCase())),
  );
  const sel = rows.find((e) => e.id === selId) ?? rows[0];
  const payload = sel
    ? { logId: sel.id, timestamp: sel.time, user: sel.user, action: sel.action, module: sel.module, before: sel.before, after: sel.after }
    : null;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search logs…"
          aria-label="Search logs"
          className="min-w-0 flex-1 rounded-lg border border-brand-gray/25 px-3 py-1.5 text-xs text-brand-navy outline-none focus:border-brand-cyan sm:max-w-[12rem]"
        />
        <select aria-label="Module" value={module} onChange={(e) => setModule(e.target.value)} className={selectCls}>
          {MODULES.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
        <select aria-label="User" value={user} onChange={(e) => setUser(e.target.value)} className={selectCls}>
          {USERS.map((u) => (
            <option key={u}>{u}</option>
          ))}
        </select>
        <span className="rounded-full bg-brand-cyan/15 px-2.5 py-1 text-[11px] font-medium text-brand-navy">
          10+ filters available
        </span>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
        <span className="mr-1 font-medium text-brand-gray">Action</span>
        {GROUPS.map((g) => (
          <button
            key={g}
            type="button"
            aria-pressed={group === g}
            onClick={() => setGroup(g)}
            className={`rounded-full border px-2.5 py-1 transition-colors ${
              group === g
                ? "border-brand-navy bg-brand-navy text-white"
                : "border-brand-gray/25 text-brand-gray hover:border-brand-cyan hover:text-brand-navy"
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="min-w-0 overflow-x-auto rounded-xl border border-brand-gray/15">
          <table className="w-full text-left text-xs">
            <thead className="bg-brand-navy/[0.04] text-brand-gray">
              <tr>
                {["Time", "User", "Action", "Record"].map((h) => (
                  <th key={h} className="whitespace-nowrap px-2.5 py-2 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-gray/10 text-brand-navy">
              {rows.map((e) => {
                const on = sel?.id === e.id;
                return (
                  <tr
                    key={e.id}
                    tabIndex={0}
                    aria-selected={on}
                    onClick={() => setSelId(e.id)}
                    onKeyDown={(ev) => ev.key === "Enter" && setSelId(e.id)}
                    className={`cursor-pointer transition-colors ${on ? "bg-brand-cyan/10" : "hover:bg-brand-navy/[0.03]"}`}
                  >
                    <td className="whitespace-nowrap px-2.5 py-2.5 text-brand-gray">{e.time}</td>
                    <td className="whitespace-nowrap px-2.5 py-2.5">{e.user}</td>
                    <td className="whitespace-nowrap px-2.5 py-2.5">
                      <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${tone[e.group]}`}>
                        {e.action}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-2.5 py-2.5">{e.target}</td>
                  </tr>
                );
              })}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-3 py-6 text-center text-brand-gray">
                    No log entries match these filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="min-w-0 rounded-xl bg-brand-navy p-3 text-white" aria-live="polite">
          <p className="text-[11px] font-bold uppercase tracking-wider text-brand-cyan">JSON payload</p>
          <pre className="mt-2 max-h-72 overflow-auto text-[11px] leading-5 text-white/90">
            {payload ? JSON.stringify(payload, null, 2) : "Select a log entry to inspect its payload."}
          </pre>
        </div>
      </div>
    </div>
  );
}s