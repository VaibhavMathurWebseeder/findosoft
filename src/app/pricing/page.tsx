import type { Metadata } from "next";
import FreeTrialBanner from "./_components/freeTrialBanner";
import CtaBanner from "../components/ctaBanner";
import PricingPlans from "./_components/pricingPlan";
import BillingFlexibility from "./_components/billingFlexibility";
import PricingFaq from "./_components/pricingFAQ";

export const metadata: Metadata = {
  title: "Pricing & Plans | findoSoft",
  description:
    "Clear, transparent comparison of findoSoft company plans. Every new account gets a 1-company free trial.",
};

export default function PricingPage() {
  return (
    <main>
      <header className="border-b border-brand-gray/10 bg-brand-navy/3">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <h1 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
            Pricing &amp; Plans
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-brand-gray sm:text-lg">
            A clear, transparent comparison of the two company plans.
          </p>
        </div>
      </header>

      <FreeTrialBanner />

      <PricingPlans />
      <BillingFlexibility />
      <PricingFaq />

      <CtaBanner />
    </main>
  );
}
