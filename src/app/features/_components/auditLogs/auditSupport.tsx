import { Frame, Row, Tick } from "./module-ui";
import AuditDemo from "./audit-demo";
import TicketsDemo from "./tickets-demo";

export default function AuditSupport() {
  return (
    <section
      id="audit-logs"
      aria-labelledby="audit-heading"
      className="scroll-mt-20 border-t border-brand-gray/10 bg-brand-navy/[0.03]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <p className="text-sm font-bold uppercase tracking-wider text-brand-cyan">Module 6</p>
        <h2
          id="audit-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl lg:text-4xl"
        >
          Audit Logs &amp; Support
        </h2>

        <div className="mt-12 space-y-16 lg:space-y-20">
          <div id="audit-log-viewer" className="scroll-mt-24">
            <h3 className="text-xl font-bold text-brand-navy sm:text-2xl">Audit Logs</h3>
            <ul className="mt-4 max-w-3xl space-y-2.5">
              {[
                "Account-level tracking of every create, update, delete, stock intake/adjustment, settings change, and CSV/print export",
                "10+ filters",
                "JSON payload inspection",
              ].map((p) => (
                <li key={p} className="flex gap-2.5 text-base leading-6 text-brand-navy">
                  <Tick />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Frame title="findoSoft · Audit Logs">
                <AuditDemo />
              </Frame>
            </div>
          </div>

          <Row
            flip
            id="support"
            title="Support Tickets"
            points={[
              "Built-in company helpdesk",
              "Raise and track support requests directly inside the portal",
            ]}
          >
            <Frame title="findoSoft · Support">
              <TicketsDemo />
            </Frame>
          </Row>
        </div>
      </div>
    </section>
  );
}