import type { ReactNode } from "react";

type Audience = {
  tag: string;
  title: string;
  features: string[];
  icon: ReactNode;
};

const iconProps = {
  className: "h-6 w-6",
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const AUDIENCES: Audience[] = [
  {
    tag: "B2B",
    title: "Wholesale & Distribution",
    features: [
      "Proforma invoices",
      "Bulk orders",
      "Customer ledgers",
      "Credit & receivables tracking",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
        <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
      </svg>
    ),
  },
  {
    tag: "B2C POS",
    title: "Retail & Supermarkets",
    features: [
      "Multi-tab fast POS counter",
      "Barcode/SKU lookup",
      "Cash/card/bank split",
      "Thermal receipts",
    ],
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </svg>
    ),
  },
  {
    tag: "Batch-tracked",
    title: "FMCG & Batch-Tracked Businesses",
    features: [
      "Manufacturing & expiry date tracking",
      "FIFO batch deduction",
      "Low-stock & near-expiry alerts",
    ],
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
];

function Tick() {
  return (
    <svg
      className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 011.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function AudienceStrip() {
  return (
    <section
      aria-labelledby="audience-heading"
      className="border-t border-brand-gray/10 bg-brand-navy/[0.03]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <h2
          id="audience-heading"
          className="text-center text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl"
        >
          Who Is findoSoft For?
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {AUDIENCES.map(({ tag, title, features, icon }) => (
            <article
              key={title}
              className="flex flex-col rounded-2xl border border-brand-gray/15 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy text-white">
                  {icon}
                </span>
                <span className="rounded-full bg-brand-cyan/10 px-3 py-1 text-xs font-medium text-brand-navy">
                  {tag}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-bold text-brand-navy">
                {title}
              </h3>

              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-brand-gray">
                {features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <Tick />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
