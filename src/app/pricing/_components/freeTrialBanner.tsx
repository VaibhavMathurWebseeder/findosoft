const SIGNUP_URL = "https://erp.findosoft.com/signup";

export default function FreeTrialBanner() {
  return (
    <section id="free-trial" aria-labelledby="free-trial-heading" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="relative overflow-hidden rounded-2xl border border-brand-cyan/40 bg-brand-cyan/10 p-6 sm:p-8">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-cyan/20 blur-3xl"
          />

          <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-white">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.7}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <rect x="3" y="8" width="18" height="4" rx="1" />
                  <path d="M12 8v13M5 12v9h14v-9" />
                  <path d="M12 8c-1.5-3-5-3.5-5-1.5S10 8 12 8zm0 0c1.5-3 5-3.5 5-1.5S14 8 12 8z" />
                </svg>
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-brand-navy/70">Free Trial</p>
                <h2
                  id="free-trial-heading"
                  className="mt-1 text-lg font-bold leading-snug text-brand-navy sm:text-xl"
                >
                  Every new account gets a 1-company free trial to explore findoSoft before subscribing.
                </h2>
              </div>
            </div>

            <a
              href={SIGNUP_URL}
              className="inline-flex w-full shrink-0 items-center justify-center rounded-lg bg-brand-navy px-6 py-3 text-base font-bold text-white transition-colors hover:bg-brand-navy/90 md:w-auto"
            >
              Start Free Trial&nbsp;&rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}