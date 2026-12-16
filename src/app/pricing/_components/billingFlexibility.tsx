const CYCLES = ["Monthly", "Quarterly", "Annual", "Custom multi-month"];

// Illustrative example only
const COMPANIES = [
  { name: "Al Noor Trading LLC", cycle: "Annual" },
  { name: "Gulf Fresh Foods FZE", cycle: "Quarterly" },
  { name: "Desert Rose Retail", cycle: "Custom · 18 months" },
];

export default function BillingFlexibility() {
  return (
    <section
      id="billing"
      aria-labelledby="billing-heading"
      className="scroll-mt-20 border-t border-brand-gray/10 bg-brand-navy/[0.03]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2
              id="billing-heading"
              className="text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl lg:text-4xl"
            >
              Billing Flexibility
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-brand-gray sm:text-lg">
              Monthly, Quarterly, Annual, and custom multi-month subscription cycles managed per company.
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {CYCLES.map((c) => (
                <li
                  key={c}
                  className="rounded-full border border-brand-navy/20 bg-white px-4 py-1.5 text-sm font-medium text-brand-navy"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-brand-gray/20 bg-white p-5 shadow-xl shadow-brand-navy/10 sm:p-6">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand-gray">One account, per-company cycles</p>
              <span className="text-[11px] text-brand-gray/70">Example</span>
            </div>
            <ul className="mt-3 space-y-2">
              {COMPANIES.map((c) => (
                <li
                  key={c.name}
                  className="flex items-center justify-between gap-3 rounded-xl border border-brand-gray/15 px-4 py-3"
                >
                  <span className="text-sm font-medium text-brand-navy">{c.name}</span>
                  <span className="shrink-0 rounded-full bg-brand-cyan/15 px-3 py-1 text-xs font-medium text-brand-navy">
                    {c.cycle}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}