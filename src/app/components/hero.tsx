import DashboardPreview from "./dashboardPreview";

const SIGNUP_URL = "https://erp.findosoft.com/signup";
const LOGIN_URL = "https://erp.findosoft.com/login";

const MICRO = [
  "1-company free trial included",
  "No credit card required",
  "Ready in 2 minutes",
];

function Check() {
  return (
    <svg
      className="h-4 w-4 shrink-0 text-brand-cyan"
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

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* soft brand glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-0 h-[28rem] w-[28rem] rounded-full bg-brand-cyan/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-24">
        {/* Copy */}
        <div>
          <span className="inline-flex items-center rounded-full border border-brand-cyan/40 bg-brand-cyan/10 px-3 py-1 text-xs font-medium text-brand-navy sm:text-sm">
            Built for UAE &amp; GCC Businesses&nbsp;&bull;&nbsp;VAT-Ready ERP
          </span>

          <h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
            Run Your Entire Business &mdash; From B2B Invoicing &amp; Stock
            Batches to B2C POS &mdash;{" "}
            <span className="text-brand-cyan">In One Place.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-brand-gray sm:text-lg">
            findoSoft unifies inventory, batch &amp; expiry tracking,
            B2B/proforma billing, retail POS, vendor purchases, accounting, and
            full audit trails in one fast cloud workspace.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={SIGNUP_URL}
              className="inline-flex items-center justify-center rounded-lg bg-brand-navy px-6 py-3 text-base font-bold text-white transition-colors hover:bg-brand-navy/90"
            >
              Start Your Free Trial&nbsp;&rarr;
            </a>
            <a
              href={LOGIN_URL}
              className="inline-flex items-center justify-center rounded-lg border border-brand-navy px-6 py-3 text-base font-medium text-brand-navy transition-colors hover:bg-brand-navy/5"
            >
              Company Login
            </a>
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-brand-gray">
            {MICRO.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check />
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Visual */}
        <DashboardPreview />
      </div>
    </section>
  );
}
