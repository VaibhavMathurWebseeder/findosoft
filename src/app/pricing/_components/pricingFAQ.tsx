// TODO: answers are drafted from the product copy only. Confirm each one (especially
// "switching plans") against the actual billing rules before publishing.
const FAQS = [
    {
      q: "Who is eligible for the free trial?",
      a: "Every new account gets a 1-company free trial to explore findoSoft before subscribing. Sign up on erp.findosoft.com and activate your free company trial. No credit card is required.",
    },
    {
      q: "Can I switch plans?",
      a: "The B2C Plan includes everything in the B2B Plan by default, so moving to B2C adds the POS counter, customer mobile lookup and retail returns on top of the full B2B suite. For help with a change, raise a ticket from the built-in helpdesk inside the portal.",
    },
    {
      q: "How does billing work with multiple companies?",
      a: "Subscription cycles are managed per company. Each company can run on a Monthly, Quarterly, Annual or custom multi-month cycle, and you can switch between companies from a single account.",
    },
    {
      q: "Is findoSoft ready for UAE VAT?",
      a: "findoSoft is built as a VAT-ready ERP for UAE and GCC businesses: configurable VAT/tax slabs, company tax registration (TRN/GSTIN) support, and calendar-year (1 Jan – 31 Dec) default filtering with multi-year and custom date-range switching.",
    },
    {
      q: "Can I export my data?",
      a: "Yes. You can export to CSV or print, and every export is recorded in the account-level audit log. Items and prices can also be bulk-imported from Excel.",
    },
  ];
  
  export default function PricingFaq() {
    return (
      <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-20 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <h2
            id="faq-heading"
            className="text-center text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl"
          >
            Frequently Asked Questions
          </h2>
  
          <div className="mt-10 divide-y divide-brand-gray/15 rounded-2xl border border-brand-gray/20">
            {FAQS.map((f) => (
              <details key={f.q} className="group px-5 py-4 sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-bold text-brand-navy [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <svg
                    className="h-5 w-5 shrink-0 text-brand-gray transition-transform group-open:rotate-180"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.3 7.3a1 1 0 011.4 0L10 10.6l3.3-3.3a1 1 0 111.4 1.4l-4 4a1 1 0 01-1.4 0l-4-4a1 1 0 010-1.4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </summary>
                <p className="mt-3 text-sm leading-6 text-brand-gray sm:text-base sm:leading-7">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    );
  }