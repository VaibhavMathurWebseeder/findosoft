"use client";

import { useState, type ReactNode } from "react";

/* ---------- sample data (marketing mockup only) ---------- */

const COLUMNS = ["Invoice", "Customer", "Date", "Amount", "Status"] as const;
type Col = (typeof COLUMNS)[number];

const ROWS: Record<Col, string>[] = [
  { Invoice: "INV-1042", Customer: "Al Noor Trading", Date: "12 Dec", Amount: "AED 8,400", Status: "Paid" },
  { Invoice: "INV-1041", Customer: "Gulf Fresh Foods", Date: "11 Dec", Amount: "AED 3,150", Status: "Due" },
  { Invoice: "INV-1040", Customer: "Desert Rose Retail", Date: "10 Dec", Amount: "AED 12,980", Status: "Paid" },
  { Invoice: "INV-1039", Customer: "Al Noor Trading", Date: "09 Dec", Amount: "AED 5,720", Status: "Partial" },
  { Invoice: "INV-1038", Customer: "Marina Mini Mart", Date: "08 Dec", Amount: "AED 1,260", Status: "Paid" },
];

const COMPANIES = [
  { name: "Al Noor Trading LLC", sales: "AED 48,250", stock: "AED 612,000" },
  { name: "Gulf Fresh Foods FZE", sales: "AED 31,980", stock: "AED 284,500" },
  { name: "Desert Rose Retail", sales: "AED 12,740", stock: "AED 96,300" },
];

const LINKS = {
  Customer: { name: "Al Noor Trading", history: ["INV-1042 · AED 8,400 · Paid", "INV-1039 · AED 5,720 · Partial", "Receipt RC-310 · AED 4,000"] },
  Product: { name: "Basmati Rice 5kg", history: ["Batch B-2291 · exp 14 Aug 2027", "Sold 240 units this month", "Last purchase · AED 18.50/unit"] },
  Vendor: { name: "Gulf Agro Supplies", history: ["PO-0087 · AED 22,400 · Received", "Bill PB-0112 · AED 22,400 · Paid", "Return PR-0009 · AED 640"] },
} as const;
type LinkKey = keyof typeof LINKS;

const ITEMS = [
  {
    id: "tables",
    title: "Munim-Style Power Tables",
    text: "Drag-and-drop column reordering, show/hide columns, row density toggle, fullscreen mode (Esc to exit), and multi-filter toolbars across every module.",
  },
  {
    id: "company",
    title: "Multi-Company Management",
    text: "Switch seamlessly between multiple companies from a single account with global Ctrl+K search.",
  },
  {
    id: "links",
    title: "Interlinked Records",
    text: "Click any customer, vendor, manufacturer, product, or invoice to jump directly to its full detail history.",
  },
] as const;
type ItemId = (typeof ITEMS)[number]["id"];

/* ---------- small pieces ---------- */

const statusStyle: Record<string, string> = {
  Paid: "bg-emerald-50 text-emerald-700",
  Due: "bg-amber-50 text-amber-700",
  Partial: "bg-brand-cyan/15 text-brand-navy",
};

function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded border border-brand-gray/30 bg-white px-1.5 py-0.5 font-sans text-[11px] font-medium text-brand-gray">
      {children}
    </kbd>
  );
}

function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-brand-gray/20 bg-white shadow-xl shadow-brand-navy/10">
      <div className="flex items-center gap-2 border-b border-brand-gray/15 bg-brand-navy/3 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-brand-gray/30" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-gray/30" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-gray/30" />
        <span className="ml-3 text-xs font-medium text-brand-gray">{title}</span>
        <span className="ml-auto text-[11px] text-brand-gray/70">Sample data</span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

/* ---------- previews ---------- */

function TablePreview() {
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState<Col[]>([]);
  const visible = COLUMNS.filter((c) => !hidden.includes(c));
  const toggle = (c: Col) =>
    setHidden((h) => (h.includes(c) ? h.filter((x) => x !== c) : [...h, c]));

  return (
    <Frame title="findoSoft · Sales Invoices">
      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
        <span className="font-medium text-brand-gray">Columns:</span>
        {COLUMNS.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={!hidden.includes(c)}
            onClick={() => toggle(c)}
            disabled={!hidden.includes(c) && visible.length === 1}
            className={`rounded-full border px-2.5 py-1 transition-colors disabled:opacity-40 ${
              hidden.includes(c)
                ? "border-brand-gray/25 text-brand-gray line-through"
                : "border-brand-navy bg-brand-navy text-white"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="inline-flex rounded-lg bg-brand-navy/5 p-0.5" role="group" aria-label="Row density">
          {(["Comfortable", "Compact"] as const).map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={(d === "Compact") === compact}
              onClick={() => setCompact(d === "Compact")}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                (d === "Compact") === compact
                  ? "bg-white text-brand-navy shadow-sm"
                  : "text-brand-gray hover:text-brand-navy"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <span className="flex items-center gap-1.5 text-brand-gray">
          Fullscreen &middot; <Kbd>Esc</Kbd> to exit
        </span>
      </div>

      <div className="overflow-x-auto rounded-xl border border-brand-gray/15">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-brand-navy/4 text-brand-gray">
            <tr>
              {visible.map((c) => (
                <th key={c} className="whitespace-nowrap px-3 py-2 font-medium">
                  <span className="mr-1 text-brand-gray/50" aria-hidden>
                    ⋮⋮
                  </span>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-gray/10 text-brand-navy">
            {ROWS.map((r) => (
              <tr key={r.Invoice}>
                {visible.map((c) => (
                  <td
                    key={c}
                    className={`whitespace-nowrap px-3 transition-all ${compact ? "py-1" : "py-2.5"}`}
                  >
                    {c === "Status" ? (
                      <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${statusStyle[r[c]]}`}>
                        {r[c]}
                      </span>
                    ) : (
                      r[c]
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  );
}

function CompanyPreview() {
  const [active, setActive] = useState(0);
  const c = COMPANIES[active];

  return (
    <Frame title="findoSoft · Switch company">
      <div className="rounded-xl border border-brand-gray/15 p-3">
        <p className="text-[11px] font-bold uppercase tracking-wider text-brand-gray">Your companies</p>
        <div className="mt-2 space-y-1.5" role="radiogroup" aria-label="Company">
          {COMPANIES.map((co, i) => (
            <button
              key={co.name}
              type="button"
              role="radio"
              aria-checked={i === active}
              onClick={() => setActive(i)}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                i === active ? "bg-brand-navy text-white" : "text-brand-navy hover:bg-brand-navy/5"
              }`}
            >
              {co.name}
              {i === active && <span className="text-xs text-brand-cyan">Active</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-brand-gray/15 p-3">
          <p className="text-xs text-brand-gray">Today&apos;s Sales</p>
          <p className="mt-1 text-lg font-bold text-brand-navy">{c.sales}</p>
        </div>
        <div className="rounded-xl border border-brand-gray/15 p-3">
          <p className="text-xs text-brand-gray">Stock Value</p>
          <p className="mt-1 text-lg font-bold text-brand-navy">{c.stock}</p>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-brand-cyan/40 bg-brand-cyan/5 p-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-brand-gray">Search customers, products, invoices&hellip;</span>
          <span className="flex gap-1">
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </span>
        </div>
        <ul className="mt-2 space-y-1 text-xs text-brand-navy">
          {["Al Noor Trading · Customer", "INV-1042 · Invoice", "Basmati Rice 5kg · Product"].map((r) => (
            <li key={r} className="rounded-md bg-white px-2.5 py-1.5">
              {r}
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

function LinksPreview() {
  const [sel, setSel] = useState<LinkKey>("Customer");
  const { name, history } = LINKS[sel];

  return (
    <Frame title="findoSoft · INV-1042">
      <div className="rounded-xl border border-brand-gray/15 p-3">
        <div className="flex items-center justify-between">
          <p className="text-sm font-bold text-brand-navy">Invoice INV-1042</p>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">Paid</span>
        </div>
        <p className="mt-1 text-xs text-brand-gray">Click a linked record to open its history</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {(Object.keys(LINKS) as LinkKey[]).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={sel === k}
              onClick={() => setSel(k)}
              className={`rounded-lg border px-3 py-1.5 text-left text-xs transition-colors ${
                sel === k
                  ? "border-brand-navy bg-brand-navy text-white"
                  : "border-brand-gray/25 text-brand-navy hover:border-brand-cyan"
              }`}
            >
              <span className={`block text-[10px] uppercase tracking-wide ${sel === k ? "text-brand-cyan" : "text-brand-gray"}`}>
                {k}
              </span>
              <span className="font-medium underline decoration-brand-cyan underline-offset-2">{LINKS[k].name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-brand-gray/15 p-3" aria-live="polite">
        <p className="text-[11px] font-bold uppercase tracking-wider text-brand-gray">
          {sel} history &middot; {name}
        </p>
        <ul className="mt-2 space-y-1.5">
          {history.map((h) => (
            <li key={h} className="flex items-center gap-2 text-sm text-brand-navy">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-cyan" />
              {h}
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

/* ---------- section ---------- */

export default function UxShowcase() {
  const [tab, setTab] = useState<ItemId>("tables");

  return (
    <section aria-labelledby="ux-heading" className="bg-brand-navy/5 border-t border-brand-gray/10">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <h2
          id="ux-heading"
          className="text-center text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl"
        >
          Designed for Speed &amp; Control
        </h2>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
          <div role="tablist" aria-label="UX highlights" aria-orientation="vertical" className="space-y-3">
            {ITEMS.map((it) => {
              const on = tab === it.id;
              return (
                <button
                  key={it.id}
                  id={`tab-${it.id}`}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  aria-controls="ux-panel"
                  onClick={() => setTab(it.id)}
                  className={`w-full rounded-2xl border p-5 text-left transition-all ${
                    on
                      ? "border-brand-navy bg-white shadow-lg shadow-brand-navy/10"
                      : "border-brand-gray/15 bg-white/60 hover:border-brand-cyan/60 hover:bg-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className={`h-8 w-1 rounded-full ${on ? "bg-brand-cyan" : "bg-brand-gray/20"}`} />
                    <span className="text-lg font-bold text-brand-navy">{it.title}</span>
                  </span>
                  <span className="mt-2 block pl-4 text-sm leading-6 text-brand-gray">{it.text}</span>
                </button>
              );
            })}
          </div>

          <div id="ux-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
            {tab === "tables" && <TablePreview />}
            {tab === "company" && <CompanyPreview />}
            {tab === "links" && <LinksPreview />}
          </div>
        </div>
      </div>
    </section>
  );
}