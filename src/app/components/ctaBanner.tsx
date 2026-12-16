const SIGNUP_URL = "https://erp.findosoft.com/signup";
const LOGIN_URL = "https://erp.findosoft.com/login";

export default function CtaBanner() {
  return (
    <section aria-labelledby="cta-heading" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-brand-navy px-6 py-14 text-center sm:px-12 lg:py-16">
          {/* soft brand glows */}
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-cyan/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-brand-cyan/15 blur-3xl"
          />

          <div className="relative">
            <h2
              id="cta-heading"
              className="mx-auto max-w-2xl text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl"
            >
              Ready to simplify your inventory, billing, and accounts?
            </h2>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={SIGNUP_URL}
                className="inline-flex w-full items-center justify-center rounded-lg bg-white px-6 py-3 text-base font-bold text-brand-navy transition-colors hover:bg-white/90 sm:w-auto"
              >
                Start Free Trial&nbsp;&rarr;
              </a>
              <a
                href={LOGIN_URL}
                className="inline-flex w-full items-center justify-center rounded-lg border border-white/60 px-6 py-3 text-base font-medium text-white transition-colors hover:bg-white/10 sm:w-auto"
              >
                Login to Your Company
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}