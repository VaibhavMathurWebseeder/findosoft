import type { ReactNode } from "react";

type Feature = { title: string; description: string; icon: ReactNode };

const svgProps = {
  className: "h-6 w-6",
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const FEATURES: Feature[] = [
  {
    title: "Smart Dashboard & Live KPIs",
    description:
      "Real-time sales, receivables, payables, cash/bank inflow, stock value, 6-month sales vs purchase trends, and an interactive Setup Guide.",
    icon: (
      <svg {...svgProps}>
        <path d="M4 20h16M7 20v-6M12 20V6M17 20v-9" />
      </svg>
    ),
  },
  {
    title: "Inventory, Batches & Expiry (FIFO)",
    description:
      "Product code–first catalog, batch/lot intake, expiry alerts, reorder thresholds, and bulk Excel price imports.",
    icon: (
      <svg {...svgProps}>
        <path d="M3 7l9-4 9 4-9 4-9-4z" />
        <path d="M3 7v10l9 4 9-4V7M12 11v10" />
      </svg>
    ),
  },
  {
    title: "B2B Invoicing & Proformas",
    description:
      "Create B2B tax invoices, proformas, and sales returns with 4 customizable print templates (Modern Banner, Classic Corporate, Clean Minimalist, Compact Thermal).",
    icon: (
      <svg {...svgProps}>
        <path d="M7 3h7l5 5v13H7z" />
        <path d="M14 3v5h5M10 13h6M10 17h6" />
      </svg>
    ),
  },
  {
    title: "High-Speed B2C POS Counter",
    description:
      "Multi-tab retail billing, instant SKU/barcode search, automatic FIFO batch stock locking, and instant receipt printing.",
    icon: (
      <svg {...svgProps}>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M7 8v4M10 8v4M13 8v4M16 8v4M8 20h8M12 16v4" />
      </svg>
    ),
  },
  {
    title: "Purchases & Vendor Rate Comparison",
    description:
      "Purchase Orders, Purchase Bills, Purchase Returns, and side-by-side vendor quote comparison to always buy at the best rate.",
    icon: (
      <svg {...svgProps}>
        <path d="M4 8h13m0 0l-3-3m3 3l-3 3M20 16H7m0 0l3-3m-3 3l3 3" />
      </svg>
    ),
  },
  {
    title: "UAE VAT, Accounts & Audit Logs",
    description:
      "Configurable VAT rates, Chart of Accounts & bank ledgers, UAE calendar-year (Jan 1 – Dec 31) filtering, and a complete account-level Audit Log.",
    icon: (
      <svg {...svgProps}>
        <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
];

export default function FeatureGrid() {
  return (
    <section aria-labelledby="features-heading" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <h2
          id="features-heading"
          className="text-center text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl"
        >
          Core Feature Highlights
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ title, description, icon }) => (
            <article
              key={title}
              className="group rounded-2xl border border-brand-gray/15 p-6 transition-all hover:-translate-y-0.5 hover:border-brand-cyan/50 hover:shadow-lg hover:shadow-brand-navy/5"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy/[0.06] text-brand-navy transition-colors group-hover:bg-brand-navy group-hover:text-white">
                {icon}
              </span>
              <h3 className="mt-5 text-lg font-bold text-brand-navy">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-brand-gray">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
