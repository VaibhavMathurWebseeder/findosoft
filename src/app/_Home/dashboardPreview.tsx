"use client";

import { useState } from "react";

// Sample data for the marketing mockup only (AED, in thousands)
const RANGES = {
  "6 months": {
    labels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    sales: [310, 345, 330, 402, 438, 470],
    purchases: [220, 250, 240, 281, 300, 322],
  },
  "6 weeks": {
    labels: ["W1", "W2", "W3", "W4", "W5", "W6"],
    sales: [72, 80, 77, 91, 98, 104],
    purchases: [50, 58, 52, 63, 66, 71],
  },
} as const;
type RangeKey = keyof typeof RANGES;

const KPIS = [
  { label: "Today's Sales", value: "AED 48,250", note: "+12.4% vs yesterday", up: true },
  { label: "Receivables", value: "AED 126,400", note: "7 invoices due", up: false },
  { label: "Low Stock Items", value: "14", note: "Reorder suggested", up: false },
  { label: "Expiring Batches", value: "9", note: "Within 30 days", up: false },
];

const QUICK = ["New Invoice", "Open POS", "Add Stock", "New Purchase", "Reports", "Audit Log"];

function Chart({ range }: { range: RangeKey }) {
  const { labels, sales, purchases } = RANGES[range];
  const W = 420, H = 190, padL = 8, padB = 24, padT = 10;
  const max = Math.ceil(Math.max(...sales, ...purchases) / 100) * 100;
  const innerH = H - padB - padT;
  const groupW = (W - padL) / labels.length;
  const barW = Math.min(18, groupW / 3);
  const y = (v: number) => padT + innerH - (v / max) * innerH;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-auto w-full"
      role="img"
      aria-label={`Sales versus purchases, last ${range} (sample data)`}
    >
      {[0, 0.5, 1].map((g) => (
        <line
          key={g}
          x1={padL}
          x2={W}
          y1={padT + innerH * g}
          y2={padT + innerH * g}
          stroke="currentColor"
          className="text-brand-gray/15"
        />
      ))}
      {labels.map((l, i) => {
        const cx = padL + groupW * i + groupW / 2;
        return (
          <g key={l}>
            <rect
              x={cx - barW - 1.5}
              y={y(sales[i])}
              width={barW}
              height={padT + innerH - y(sales[i])}
              rx={3}
              className="fill-brand-navy"
            />
            <rect
              x={cx + 1.5}
              y={y(purchases[i])}
              width={barW}
              height={padT + innerH - y(purchases[i])}
              rx={3}
              className="fill-brand-cyan"
            />
            <text x={cx} y={H - 6} textAnchor="middle" className="fill-brand-gray text-[11px]">
              {l}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function DashboardPreview() {
  const [range, setRange] = useState<RangeKey>("6 months");

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl border border-brand-gray/20 bg-white shadow-2xl shadow-brand-navy/10">
        {/* window bar */}
        <div className="flex items-center gap-2 border-b border-brand-gray/15 bg-brand-navy/[0.03] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-brand-gray/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand-gray/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand-gray/30" />
          <span className="ml-3 text-xs font-medium text-brand-gray">findoSoft &middot; Dashboard</span>
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          {/* KPIs */}
          <div className="grid grid-cols-2 gap-3">
            {KPIS.map((k) => (
              <div key={k.label} className="rounded-xl border border-brand-gray/15 p-3">
                <p className="text-xs text-brand-gray">{k.label}</p>
                <p className="mt-1 text-lg font-bold text-brand-navy sm:text-xl">{k.value}</p>
                <p className={`mt-0.5 text-[11px] ${k.up ? "text-emerald-600" : "text-brand-gray"}`}>
                  {k.note}
                </p>
              </div>
            ))}
          </div>

          {/* Quick access */}
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-brand-gray">
              Quick Access
            </p>
            <div className="grid grid-cols-3 gap-2">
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
          </div>

          {/* Chart */}
          <div className="rounded-xl border border-brand-gray/15 p-3 sm:p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-brand-navy">Sales vs Purchases</p>
              <div className="inline-flex rounded-lg bg-brand-navy/[0.05] p-0.5" role="group" aria-label="Chart range">
                {(Object.keys(RANGES) as RangeKey[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRange(r)}
                    aria-pressed={range === r}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      range === r ? "bg-white text-brand-navy shadow-sm" : "text-brand-gray hover:text-brand-navy"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <Chart range={range} />
            <div className="mt-2 flex items-center gap-4 text-xs text-brand-gray">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-brand-navy" /> Sales
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-brand-cyan" /> Purchases
              </span>
              <span className="ml-auto">AED, thousands &middot; sample data</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}