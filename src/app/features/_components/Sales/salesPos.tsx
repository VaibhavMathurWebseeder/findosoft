import { Frame, Row } from "./moduleUI"
import B2bDemo from "./b2bDemo";
import PosDemo from "./posDemo";
import InvoiceDesigner from "./invoiceDesigner";

export default function SalesPos() {
  return (
    <section id="sales" aria-labelledby="sales-heading" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <p className="text-sm font-bold uppercase tracking-wider text-brand-cyan">Module 3</p>
        <h2
          id="sales-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl lg:text-4xl"
        >
          Sales &amp; B2C POS
        </h2>

        <div className="mt-12 space-y-16 lg:space-y-20">
          <Row
            id="b2b-billing"
            title="B2B Sales"
            points={[
              "Tax Invoices, Proforma Invoices, Sales Returns",
              "Payment recording",
              "Due date & status filters",
            ]}
          >
            <Frame title="findoSoft · Sales">
              <B2bDemo />
            </Frame>
          </Row>

          <Row
            id="b2c-pos"
            flip
            wide
            title="B2C POS Counter"
            points={[
              "Multi-tab checkout",
              "Customer mobile lookup",
              "Paid/balance bills",
              "POS returns",
              "Thermal receipt printing",
            ]}
          >
            <Frame title="findoSoft · POS Counter">
              <PosDemo />
            </Frame>
          </Row>

          <Row
            id="invoice-customization"
            title="Invoice Customization"
            points={[
              "4 invoice templates",
              "Logo & authorized signature toggles",
              "Custom prefixes/terms",
            ]}
          >
            <Frame title="findoSoft · Invoice settings">
              <InvoiceDesigner />
            </Frame>
          </Row>
        </div>
      </div>
    </section>
  );
}