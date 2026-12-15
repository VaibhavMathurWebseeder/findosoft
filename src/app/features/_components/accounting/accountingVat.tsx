import { Frame, Row } from "../Sales/moduleUI"
import CoaDemo from "./coaDemo";
import VatDemo from "./vatDemo";
import FyDemo from "./fyDemo";

export default function AccountingVat() {
  return (
    <section id="accounting-vat" aria-labelledby="accounting-heading" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <p className="text-sm font-bold uppercase tracking-wider text-brand-cyan">Module 5</p>
        <h2
          id="accounting-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl lg:text-4xl"
        >
          Accounting, Banking &amp; UAE VAT
        </h2>

        <div className="mt-12 space-y-16 lg:space-y-20">
          <Row
            title="Account Master"
            points={[
              "Chart of Accounts (CoA)",
              "Custom account groups",
              "Ledgers",
              "Bank/Cash account management",
            ]}
          >
            <Frame title="findoSoft · Accounts">
              <CoaDemo />
            </Frame>
          </Row>

          <Row
            flip
            title="Tax & VAT"
            points={[
              "Configurable VAT/tax slabs",
              "Company tax registration (TRN/GSTIN) support",
            ]}
          >
            <Frame title="findoSoft · Tax settings">
              <VatDemo />
            </Frame>
          </Row>

          <Row
            title="UAE Financial Year"
            points={[
              "Calendar-year (Jan 1 – Dec 31) default filtering",
              "Multi-year & custom date-range switching",
            ]}
          >
            <Frame title="findoSoft · Reports">
              <FyDemo />
            </Frame>
          </Row>
        </div>
      </div>
    </section>
  );
}