const SIGNUP_URL = "https://erp.findosoft.com/signup";

const STEPS = [
  {
    title: "Create Your Account",
    text: "Sign up on erp.findosoft.com and activate your free company trial.",
  },
  {
    title: "Set Up Your Company",
    text: "Follow the guided Setup Checklist (company profile & TRN, VAT slabs, invoice prefixes, bank ledgers, and demo data or Excel import).",
  },
  {
    title: "Start Billing & Tracking",
    text: "Issue B2B invoices, run the POS counter, track stock batches, and monitor everything in real time.",
  },
];

export default function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <h2
          id="how-heading"
          className="text-center text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl"
        >
          How It Works
        </h2>

        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map(({ title, text }, i) => (
            <li
              key={title}
              className={`relative flex gap-5 md:flex-col md:items-center md:gap-0 md:text-center ${
                i < STEPS.length - 1
                  ? "md:before:absolute md:before:left-[calc(50%+2rem)] md:before:top-6 md:before:h-px md:before:w-[calc(100%-2rem)] md:before:border-t md:before:border-dashed md:before:border-brand-cyan/60 md:before:content-['']"
                  : ""
              }`}
            >
              <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-navy text-lg font-bold text-white ring-4 ring-brand-cyan/20">
                {i + 1}
              </span>
              <div className="md:mt-5">
                <h3 className="text-lg font-bold text-brand-navy">{title}</h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-brand-gray md:mx-auto">{text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 text-center">
          <a
            href={SIGNUP_URL}
            className="inline-flex items-center justify-center rounded-lg bg-brand-navy px-6 py-3 text-base font-bold text-white transition-colors hover:bg-brand-navy/90"
          >
            Launch Free Trial Now&nbsp;&rarr;
          </a>
        </div>
      </div>
    </section>
  );
}