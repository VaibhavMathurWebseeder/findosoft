const SIGNUP_URL = "https://erp.findosoft.com/signup";

const MICRO = ["1-company free trial included", "No credit card required", "Ready in 2 minutes"];

export default function FeaturesCta() {
  return (
    <section aria-labelledby="features-cta-heading" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="relative overflow-hidden rounded-3xl bg-brand-navy px-6 py-14 text-center sm:px-12 lg:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-cyan/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-brand-cyan/15 blur-3xl"
          />

          <div className="relative">
            <h2 id="features-cta-heading" className="sr-only">
              Start your free trial
            </h2>
            <a
              href={SIGNUP_URL}
              className="inline-flex w-full items-center justify-center rounded-lg bg-white px-8 py-4 text-lg font-bold text-brand-navy transition-colors hover:bg-white/90 sm:w-auto"
            >
              Try All Features Free&nbsp;&rarr;
            </a>
            <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/80">
              {MICRO.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}