import type { Metadata } from "next";
import AboutWhy from "./_components/aboutWhy"
import AboutPillars from "./_components/aboutPillars";
import AboutCta from "./_components/aboutCta";

export const metadata: Metadata = {
  title: "About | findoSoft",
  description:
    "findoSoft is a fast, modern ERP built to replace fragmented spreadsheets and clunky legacy software for UAE & GCC wholesale and retail operations.",
};

export default function AboutPage() {
  return (
    <main>
      <header id="mission" className="scroll-mt-20 border-b border-brand-gray/10 bg-brand-navy/[0.03]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <h1 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
            About findoSoft
          </h1>

          <div className="mt-10 max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-wider text-brand-cyan">Mission &amp; Story</p>
            <p className="mt-3 text-xl font-medium leading-9 text-brand-navy sm:text-2xl sm:leading-10">
              Built to replace fragmented spreadsheets and clunky legacy software with a fast, modern ERP
              tailored for UAE &amp; GCC wholesale and retail operations.
            </p>
          </div>
        </div>
      </header>

      <AboutWhy />
      <AboutPillars />
      <AboutCta />
    </main>
  );
}