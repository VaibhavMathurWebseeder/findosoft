const LOGIN_URL = "https://erp.findosoft.com/login";

export default function ExistingCustomerCallout() {
  return (
    <section aria-labelledby="existing-customer-heading" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="relative overflow-hidden rounded-2xl border border-brand-cyan/40 bg-brand-cyan/10 p-6 sm:p-8">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-cyan/20 blur-3xl"
          />
          <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 id="existing-customer-heading" className="text-xs font-bold uppercase tracking-wider text-brand-navy/70">
                Existing customer
              </h2>
              <p className="mt-1 text-lg font-bold leading-snug text-brand-navy sm:text-xl">
                Already have a findoSoft company account? Sign in to open a Support Ticket directly from your
                portal.
              </p>
            </div>
            <a
              href={LOGIN_URL}
              className="inline-flex w-full shrink-0 items-center justify-center rounded-lg bg-brand-navy px-6 py-3 text-base font-bold text-white transition-colors hover:bg-brand-navy/90 md:w-auto"
            >
              Login to Portal
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}