const SIGNUP_URL = "https://erp.findosoft.com/signup";

type Plan = {
  name: string;
  badge?: string;
  tagline: string;
  lead?: string;
  includes: string[];
  cta: string;
  featured?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "B2B Plan",
    tagline: "Best for wholesalers, distributors, and service companies.",
    includes: [
      "B2B Bulk Sales, Proformas & Returns",
      "Purchases, POs & Vendor Comparison",
      "Account Master (CoA, Ledgers & Banks)",
      "Configurable VAT Rates & Invoices",
      "Masters, Batches & Audit Logs",
    ],
    cta: "Start B2B Free Trial",
  },
  {
    name: "B2C Plan",
    badge: "Most Popular",
    tagline: "Best for retail stores, supermarkets, and hybrid wholesale + retail businesses.",
    lead: "Everything in B2B Plan by default",
    includes: [
      "Multi-Tab B2C POS Counter & Stock Locking",
      "Customer Mobile Lookup & Paid/Balance Bills",
      "B2C Retail Sales & POS Returns",
    ],
    cta: "Start B2C + B2B Free Trial",
    featured: true,
  },
];

function Tick() {
  return (
    <svg
      className="mt-1 h-4 w-4 shrink-0 text-brand-cyan"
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

export default function PricingPlans() {
  return (
    <section id="plans" aria-labelledby="plans-heading" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pb-20">
        <h2 id="plans-heading" className="sr-only">
          Company plans
        </h2>

        <div className="mx-auto grid max-w-5xl items-stretch gap-6 md:grid-cols-2 md:gap-8">
          {PLANS.map((p) => (
            <article
              key={p.name}
              className={`relative flex flex-col rounded-2xl bg-white p-6 sm:p-8 ${
                p.featured
                  ? "border-2 border-brand-navy shadow-xl shadow-brand-navy/10"
                  : "border border-brand-gray/20"
              }`}
            >
              {p.badge && (
                <span className="absolute -top-3.5 left-6 rounded-full bg-brand-cyan px-3 py-1 text-xs font-bold text-brand-navy sm:left-8">
                  {p.badge}
                </span>
              )}

              <h3 className="text-xl font-bold text-brand-navy sm:text-2xl">{p.name}</h3>
              <p className="mt-2 text-sm leading-6 text-brand-gray">{p.tagline}</p>

              <p className="mt-6 text-[11px] font-bold uppercase tracking-wider text-brand-gray">Includes</p>
              <ul className="mt-3 flex-1 space-y-2.5">
                {p.lead && (
                  <li className="flex gap-2.5 rounded-lg bg-brand-cyan/10 px-3 py-2 text-sm font-bold leading-6 text-brand-navy">
                    <Tick />
                    {p.lead}
                  </li>
                )}
                {p.includes.map((i) => (
                  <li key={i} className="flex gap-2.5 text-sm leading-6 text-brand-navy">
                    <Tick />
                    {i}
                  </li>
                ))}
              </ul>

              <a
                href={SIGNUP_URL}
                className={`mt-8 inline-flex items-center justify-center rounded-lg px-6 py-3 text-base font-bold transition-colors ${
                  p.featured
                    ? "bg-brand-navy text-white hover:bg-brand-navy/90"
                    : "border border-brand-navy text-brand-navy hover:bg-brand-navy/5"
                }`}
              >
                {p.cta}&nbsp;&rarr;
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}