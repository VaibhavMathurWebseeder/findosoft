import type { ReactNode } from "react";

const svg = {
  className: "h-6 w-6",
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const PILLARS: { title: string; points: string[]; icon: ReactNode }[] = [
  {
    title: "Speed First",
    points: ["Keyboard shortcuts (Ctrl+K)", "Quick access tiles", "Multi-tab POS"],
    icon: (
      <svg {...svg}>
        <path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z" />
      </svg>
    ),
  },
  {
    title: "Accountability",
    points: ["Every action logged with actor, timestamp, and before/after context"],
    icon: (
      <svg {...svg}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: "Regional Fit",
    points: ["UAE calendar financial year", "AED currency formatting", "TRN/VAT-ready invoicing"],
    icon: (
      <svg {...svg}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
      </svg>
    ),
  },
];

function Tick() {
  return (
    <svg className="mt-1 h-4 w-4 shrink-0 text-brand-cyan" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 011.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function AboutPillars() {
  return (
    <section
      id="pillars"
      aria-labelledby="pillars-heading"
      className="scroll-mt-20 border-t border-brand-gray/10 bg-brand-navy/[0.03]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <h2
          id="pillars-heading"
          className="text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl lg:text-4xl"
        >
          Our Pillars
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PILLARS.map(({ title, points, icon }) => (
            <article
              key={title}
              className="rounded-2xl border border-brand-gray/15 bg-white p-6 shadow-sm sm:p-8"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-cyan/15 text-brand-navy">
                {icon}
              </span>
              <h3 className="mt-5 text-xl font-bold text-brand-navy">{title}</h3>
              <ul className="mt-4 space-y-2.5">
                {points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-sm leading-6 text-brand-gray">
                    <Tick />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}