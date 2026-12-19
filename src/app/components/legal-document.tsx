import Link from "next/link";
import type { ReactNode } from "react";
import { LAST_UPDATED, SUPPORT_EMAIL } from "./legal-config"

export type LegalSection = { id: string; title: string; body: ReactNode };

export const linkCls =
  "font-medium text-brand-navy underline decoration-brand-cyan underline-offset-4 hover:text-brand-cyan";

export function P({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-base leading-7 text-brand-gray">{children}</p>;
}

export function UL({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-brand-gray marker:text-brand-cyan">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export default function LegalDocument({
  title,
  intro,
  sections,
  other,
}: {
  title: string;
  intro: string;
  sections: LegalSection[];
  other: { href: string; label: string };
}) {
  const toc = sections.map((s, i) => (
    <li key={s.id}>
      <a
        href={`#${s.id}`}
        className="block rounded-md px-3 py-1.5 text-sm text-brand-gray transition-colors hover:bg-brand-navy/5 hover:text-brand-navy"
      >
        {i + 1}. {s.title}
      </a>
    </li>
  ));

  return (
    <main>
      <header className="border-b border-brand-gray/10 bg-brand-navy/3">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <h1 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">{title}</h1>
          <p className="mt-3 text-sm text-brand-gray">Last updated: {LAST_UPDATED}</p>
          <p className="mt-4 max-w-3xl text-base leading-7 text-brand-gray sm:text-lg">{intro}</p>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16 lg:px-8 lg:py-16">
        <aside>
          {/* Phone: collapsible list */}
          <details className="rounded-xl border border-brand-gray/20 px-4 py-3 lg:hidden">
            <summary className="cursor-pointer text-sm font-bold text-brand-navy">On this page</summary>
            <ul className="mt-2">{toc}</ul>
          </details>
          {/* Desktop: sticky list */}
          <nav aria-label="On this page" className="hidden lg:sticky lg:top-24 lg:block">
            <p className="px-3 text-xs font-bold uppercase tracking-wider text-brand-gray">On this page</p>
            <ul className="mt-3">{toc}</ul>
          </nav>
        </aside>

        <div className="min-w-0 max-w-3xl">
          <div className="space-y-10">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-24">
                <h2 id={`${s.id}-h`} className="text-xl font-bold text-brand-navy sm:text-2xl">
                  {i + 1}. {s.title}
                </h2>
                {s.body}
              </section>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-brand-gray/20 bg-brand-navy/3 p-6">
            <p className="text-base font-bold text-brand-navy">Questions?</p>
            <p className="mt-2 text-sm leading-6 text-brand-gray">
              Email{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} className={linkCls}>
                {SUPPORT_EMAIL}
              </a>{" "}
              or use our{" "}
              <Link href="/contact" className={linkCls}>
                contact page
              </Link>
              . You can also read our{" "}
              <Link href={other.href} className={linkCls}>
                {other.label}
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}