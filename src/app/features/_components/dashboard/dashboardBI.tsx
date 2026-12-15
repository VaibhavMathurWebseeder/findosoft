import type { ReactNode } from "react";

/* ---------- copy ---------- */

const KPI_FEATURES = [
  "Total Sales (B2B + B2C)",
  "Total Receivable",
  "Revenue Inflow (Cash vs Bank/Card)",
  "Purchase & Payable",
  "Available Stock Value",
];

const MORE_FEATURES = [
  "12 Quick Access shortcuts",
  "Low Stock & Expiry Alerts",
  "Top Selling Items",
  "Recent Activity",
  "6-month Sales vs Purchases bar chart",
  "Revenue & Collection breakdown chart",
];

/* ---------- sample data for the mockup (AED) ---------- */

const KPIS = [
  { label: "Total Sales", sub: "B2B + B2C", value: "AED 482,300", detail: "B2B 318,400 · B2C 163,900" },
  { label: "Total Receivable", sub: "Outstanding", value: "AED 126,400", detail: "7 invoices due" },
  { label: "Revenue Inflow", sub: "Cash vs Bank/Card", value: "AED 355,900", detail: "Cash 148,200 · Bank/Card 207,700" },
  { label: "Purchase & Payable", sub: "This month", value: "AED 322,000", detail: "Payable 74,500" },
  { label: "Available Stock Value", sub: "At cost", value: "AED 612,000", detail: "1,284 active products" },
];

const QUICK = [
  "New Invoice", "Proforma", "Open POS", "Add Product", "Stock Intake", "New Purchase",
  "Sales Return", "Customers", "Vendors", "Payments", "Reports", "Audit Log",
];

const MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const SALES = [310, 345, 330, 402, 438, 482];
const PURCHASES = [220, 250, 240, 281, 300, 322];

const COLLECTION = [
  { label: "Cash", value: 148200, cls: "text-brand-navy", dot: "bg-brand-navy" },
  { label: "Bank / Card", value: 207700, cls: "text-brand-cyan", dot: "bg-brand-cyan" },
  { label: "Outstanding", value: 126400, cls: "text-brand-gray/40", dot: "bg-brand-gray/40" },
];

const ALERTS = [
  { kind: "Low stock", text: "Basmati Rice 5kg", meta: "12 left · min 50", tone: "bg-amber-50 text-amber-700" },
  { kind: "Low stock", text: "Sunflower Oil 1.8L", meta: "8 left · min 30", tone: "bg-amber-50 text-amber-700" },
  { kind: "Expiry", text: "Fresh Milk 1L · B-3310", meta: "in 6 days", tone: "bg-red-50 text-red-700" },
  { kind: "Expiry", text: "Yogurt 500g · B-3294", meta: "in 11 days", tone: "bg-red-50 text-red-700" },
];

const TOP_ITEMS = [
  { name: "Basmati Rice 5kg", units: 240 },
  { name: "Sunflower Oil 1.8L", units: 186 },
  { name: "Sugar 2kg", units: 154 },
  { name: "Tea 100 Bags", units: 132 },
];

const ACTIVITY = [
  { text: "Invoice INV-1042 created", when: "2 min ago" },
  { text: "AED 4,000 received · Al Noor Trading", when: "18 min ago" },
  { text: "Stock intake B-3321 · 120 units", when: "1 h ago" },
  { text: "PO-0088 sent to Gulf Agro Supplies", when: "3 h ago" },
];

/* ---------- small pieces ---------- */

function Tick() {
  return (
    <svg className="mt-1 h-4 w-4 shrink-0 text-brand-cyan" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 011.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function Panel({
  title,
  children,
  className = "",
  center = false,
}: {
  title: string;
  children: ReactNode;
  className?: string;
  center?: boolean;
}) {
  return (
    <div className={`flex flex-col rounded-xl border border-brand-gray/15 bg-white p-4 ${className}`}>
      <h4 className="text-sm font-bold text-brand-navy">{title}</h4>
      <div className={`mt-3 ${center ? "flex flex-1 items-center justify-center" : ""}`}>{children}</div>
    </div>
  );
}

function FeatureList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-sm font-bold uppercase tracking-wider text-brand-cyan">{title}</h3>
      <ul className="mt-3 space-y-2.5">
        {items.map((i) => (
          <li key={i} className="flex gap-2.5 text-base leading-6 text-brand-navy">
            <Tick />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

function BarChart() {
  const W = 520, H = 200, padB = 24, padT = 10;
  const max = 500;
  const innerH = H - padB - padT;
  const groupW = W / MONTHS.length;
  const barW = 20;
  const y = (v: number) => padT + innerH - (v / max) * innerH;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-auto w-full"
      role="img"
      aria-label="Sales versus purchases for the last six months (sample data)"
    >
      {[0, 0.5, 1].map((g) => (
        <line
          key={g}
          x1={0}
          x2={W}
          y1={padT + innerH * g}
          y2={padT + innerH * g}
          stroke="currentColor"
          className="text-brand-gray/15"
        />
      ))}
      {MONTHS.map((m, i) => {
        const cx = groupW * i + groupW / 2;
        return (
          <g key={m}>
            <rect x={cx - barW - 2} y={y(SALES[i])} width={barW} height={padT + innerH - y(SALES[i])} rx={3} className="fill-brand-navy" />
            <rect x={cx + 2} y={y(PURCHASES[i])} width={barW} height={padT + innerH - y(PURCHASES[i])} rx={3} className="fill-brand-cyan" />
            <text x={cx} y={H - 6} textAnchor="middle" className="fill-brand-gray text-[14px]">
              {m}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function Donut() {
  const total = COLLECTION.reduce((s, c) => s + c.value, 0);
  const r = 40;
  const C = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row lg:flex-col xl:flex-row">
      <svg
        viewBox="0 0 100 100"
        className="h-36 w-36 shrink-0 -rotate-90"
        role="img"
        aria-label="Revenue and collection breakdown: cash, bank or card, and outstanding (sample data)"
      >
        {COLLECTION.map((c) => {
          const len = (c.value / total) * C;
          const el = (
            <circle
              key={c.label}
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke="currentColor"
              strokeWidth="14"
              strokeDasharray={`${len} ${C - len}`}
              strokeDashoffset={-offset}
              className={c.cls}
            />
          );
          offset += len;
          return el;
        })}
      </svg>
      <ul className="w-full space-y-2 text-sm">
        {COLLECTION.map((c) => (
          <li key={c.label} className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-brand-gray">
              <span className={`h-2.5 w-2.5 rounded-sm ${c.dot}`} />
              {c.label}
            </span>
            <span className="font-medium text-brand-navy">
              {Math.round((c.value / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- section ---------- */

export default function DashboardBI() {
  return (
    <section id="dashboard" aria-labelledby="dashboard-heading" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <p className="text-sm font-bold uppercase tracking-wider text-brand-cyan">Module 1</p>
        <h2
          id="dashboard-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl lg:text-4xl"
        >
          Dashboard &amp; Business Intelligence
        </h2>

        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:max-w-4xl">
          <FeatureList title="Top KPI cards" items={KPI_FEATURES} />
          <FeatureList title="Insights & shortcuts" items={MORE_FEATURES} />
        </div>

        {/* Dashboard mockup */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-brand-gray/20 bg-brand-navy/[0.03] shadow-xl shadow-brand-navy/10">
          <div className="flex items-center gap-2 border-b border-brand-gray/15 bg-white px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-gray/30" />
            <span className="h-2.5 w-2.5 rounded-full bg-brand-gray/30" />
            <span className="h-2.5 w-2.5 rounded-full bg-brand-gray/30" />
            <span className="ml-3 text-xs font-medium text-brand-gray">findoSoft &middot; Dashboard</span>
            <span className="ml-auto text-[11px] text-brand-gray/70">Sample data</span>
          </div>

          <div className="space-y-4 p-4 sm:p-5">
            {/* KPI cards */}
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
              {KPIS.map((k, i) => (
                <div
                  key={k.label}
                  className={`rounded-xl border border-brand-gray/15 bg-white p-3.5 ${
                    i === KPIS.length - 1 ? "col-span-2 md:col-span-1" : ""
                  }`}
                >
                  <p className="text-xs font-medium text-brand-navy">{k.label}</p>
                  <p className="text-[11px] text-brand-gray">{k.sub}</p>
                  <p className="mt-2 text-lg font-bold text-brand-navy">{k.value}</p>
                  <p className="mt-0.5 text-[11px] text-brand-gray">{k.detail}</p>
                </div>
              ))}
            </div>

            {/* Quick access */}
            <Panel title="Quick Access">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
                {QUICK.map((q) => (
                  <div
                    key={q}
                    className="flex items-center gap-2 rounded-lg bg-brand-navy/[0.04] px-2.5 py-2 text-xs font-medium text-brand-navy"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand-cyan/20 text-[11px] font-bold">
                      {q[0]}
                    </span>
                    <span className="truncate">{q}</span>
                  </div>
                ))}
              </div>
            </Panel>

            {/* Charts */}
            <div className="grid gap-4 lg:grid-cols-3">
              <Panel title="Sales vs Purchases · last 6 months" className="lg:col-span-2">
                <BarChart />
                <div className="mt-2 flex items-center gap-4 text-xs text-brand-gray">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-brand-navy" /> Sales
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-brand-cyan" /> Purchases
                  </span>
                  <span className="ml-auto">AED, thousands</span>
                </div>
              </Panel>
              <Panel title="Revenue & Collection" center>
                <Donut />
              </Panel>
            </div>

            {/* Lists */}
            <div className="grid gap-4 lg:grid-cols-3">
              <Panel title="Low Stock & Expiry Alerts">
                <ul className="space-y-2">
                  {ALERTS.map((a) => (
                    <li key={a.text} className="flex items-center justify-between gap-2 text-xs">
                      <span className="flex min-w-0 items-center gap-2">
                        <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${a.tone}`}>
                          {a.kind}
                        </span>
                        <span className="truncate text-brand-navy">{a.text}</span>
                      </span>
                      <span className="shrink-0 text-brand-gray">{a.meta}</span>
                    </li>
                  ))}
                </ul>
              </Panel>

              <Panel title="Top Selling Items">
                <ul className="space-y-2.5">
                  {TOP_ITEMS.map((t) => (
                    <li key={t.name} className="text-xs">
                      <div className="flex justify-between text-brand-navy">
                        <span>{t.name}</span>
                        <span className="text-brand-gray">{t.units} units</span>
                      </div>
                      <div className="mt-1 h-1.5 rounded-full bg-brand-navy/[0.06]">
                        <div
                          className="h-1.5 rounded-full bg-brand-navy"
                          style={{ width: `${(t.units / TOP_ITEMS[0].units) * 100}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </Panel>

              <Panel title="Recent Activity">
                <ul className="space-y-2.5">
                  {ACTIVITY.map((a) => (
                    <li key={a.text} className="flex items-start gap-2 text-xs">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-cyan" />
                      <span className="text-brand-navy">{a.text}</span>
                      <span className="ml-auto shrink-0 text-brand-gray">{a.when}</span>
                    </li>
                  ))}
                </ul>
              </Panel>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}