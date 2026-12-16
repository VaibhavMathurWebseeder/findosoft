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

const REASONS: { title: string; detail?: string; icon: ReactNode }[] = [
  {
    title: "Fast onboarding",
    detail: "Demo data + Excel import",
    icon: (
      <svg {...svg}>
        <path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z" />
      </svg>
    ),
  },
  {
    title: "Strict inventory & batch accuracy",
    icon: (
      <svg {...svg}>
        <path d="M3 7l9-4 9 4-9 4-9-4z" />
        <path d="M3 7v10l9 4 9-4V7M12 11v10" />
      </svg>
    ),
  },
  {
    title: "Clean accounting",
    icon: (
      <svg {...svg}>
        <path d="M5 3h14v18H5z" />
        <path d="M9 8h6M9 12h6M9 16h3" />
      </svg>
    ),
  },
  {
    title: "Full auditability",
    icon: (
      <svg {...svg}>
        <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
];

export default function AboutWhy() {
  return (
    <section id="why" aria-labelledby="why-heading" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <h2
          id="why-heading"
          className="text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl lg:text-4xl"
        >
          Why We Built findoSoft
        </h2>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {REASONS.map(({ title, detail, icon }, i) => (
            <li key={title} className="rounded-2xl border border-brand-gray/15 p-6">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy text-white">
                  {icon}
                </span>
                <span className="text-sm font-bold text-brand-gray/50">0{i + 1}</span>
              </div>
              <h3 className="mt-5 text-lg font-bold leading-snug text-brand-navy">{title}</h3>
              {detail && <p className="mt-2 text-sm leading-6 text-brand-gray">{detail}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}