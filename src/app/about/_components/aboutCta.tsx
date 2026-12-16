const SIGNUP_URL = "https://erp.findosoft.com/signup";

export default function AboutCta() {
  return (
    <section aria-labelledby="about-cta-heading" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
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
            <h2
              id="about-cta-heading"
              className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl"
            >
              Join findoSoft
            </h2>
            <a
              href={SIGNUP_URL}
              className="mt-8 inline-flex w-full items-center justify-center rounded-lg bg-white px-8 py-4 text-lg font-bold text-brand-navy transition-colors hover:bg-white/90 sm:w-auto"
            >
              Start Free Trial&nbsp;&rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}