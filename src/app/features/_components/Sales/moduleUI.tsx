import type { ReactNode } from "react";

/** Shared building blocks for the /features module sections. */

export function Tick() {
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

export function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-brand-gray/20 bg-white shadow-xl shadow-brand-navy/10">
      <div className="flex items-center gap-2 border-b border-brand-gray/15 bg-brand-navy/[0.03] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-brand-gray/30" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-gray/30" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-gray/30" />
        <span className="ml-3 truncate text-xs font-medium text-brand-gray">{title}</span>
        <span className="ml-auto shrink-0 text-[11px] text-brand-gray/70">Sample data</span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

/** Text on one side, mockup on the other. `flip` puts the mockup on the left; `wide` gives it more room. */
export function Row({
  id,
  title,
  points,
  flip = false,
  wide = false,
  children,
}: {
  id?: string;
  title: string;
  points: string[];
  flip?: boolean;
  wide?: boolean;
  children: ReactNode;
}) {
  const cols = wide
    ? flip
      ? "lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"
      : "lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
    : flip
      ? "lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
      : "lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]";

  return (
    <div id={id} className={`grid scroll-mt-24 grid-cols-1 items-center gap-8 lg:gap-12 ${cols}`}>
      <div className={flip ? "lg:order-2" : ""}>
        <h3 className="text-xl font-bold text-brand-navy sm:text-2xl">{title}</h3>
        <ul className="mt-4 space-y-2.5">
          {points.map((p) => (
            <li key={p} className="flex gap-2.5 text-base leading-6 text-brand-navy">
              <Tick />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className={`min-w-0 ${flip ? "lg:order-1" : ""}`}>{children}</div>
    </div>
  );
}