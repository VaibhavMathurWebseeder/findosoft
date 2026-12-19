import type { Metadata } from "next";
import Link from "next/link";
import LegalDocument, { P, UL, linkCls, type LegalSection } from "../components/legal-document";
import { SUPPORT_EMAIL } from "../components/legal-config";

export const metadata: Metadata = {
  title: "Terms of Service | findoSoft",
  description:
    "The terms for using findoSoft: free trial, subscriptions and renewals, acceptable use, uptime and support scope.",
};

// Drafted only from: trial terms, subscription renewals, acceptable use, uptime & support scope.
// TODO (legal review): trial length and what happens to trial data, auto-renewal / cancellation / refund rules,
// an uptime target or SLA, limitation of liability, governing law and jurisdiction, the legal entity name.
const SECTIONS: LegalSection[] = [
  {
    id: "service",
    title: "The service",
    body: (
      <>
        <P>
          findoSoft is a cloud ERP for inventory and batches, B2B invoicing, B2C POS, purchases, accounting and
          VAT. It is offered on a B2B Plan and a B2C Plan, and the B2C Plan includes everything in the B2B Plan.
        </P>
        <P>
          By creating an account or using findoSoft you agree to these Terms. If you use findoSoft on behalf of a
          company, you confirm that you are allowed to accept them for that company.
        </P>
      </>
    ),
  },
  {
    id: "free-trial",
    title: "Free trial",
    body: (
      <>
        <P>
          Every new account gets a 1-company free trial to explore findoSoft before subscribing. No credit card
          is required to start.
        </P>
        <P>
          The trial is for evaluating findoSoft for your own business. To keep using findoSoft after the trial,
          you need to subscribe to a plan.
        </P>
      </>
    ),
  },
  {
    id: "subscriptions",
    title: "Subscriptions and renewals",
    body: (
      <>
        <P>
          Subscriptions are managed per company. Each company can be billed on a Monthly, Quarterly, Annual or
          custom multi-month cycle.
        </P>
        <P>
          Renewals follow the billing cycle you chose for that company. Fees, taxes (including VAT where
          applicable) and payment terms are shown when you subscribe or renew.
        </P>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <P>You agree to use findoSoft lawfully and responsibly. You must not:</P>
        <UL
          items={[
            "Use findoSoft to break any law or regulation, including tax and invoicing rules.",
            "Access, or try to access, another company's data or any part of the service you are not authorised to use.",
            "Upload malicious code, or try to disrupt, overload or probe the security of the service.",
            "Share your login with people outside your company.",
          ]}
        />
        <P>We may suspend access to an account that breaches these rules.</P>
      </>
    ),
  },
  {
    id: "your-responsibilities",
    title: "Your data and responsibilities",
    body: (
      <>
        <P>
          Your data remains yours, as set out in our{" "}
          <Link href="/privacy" className={linkCls}>
            Privacy Policy
          </Link>
          .
        </P>
        <P>
          You are responsible for the accuracy of the data you enter and for how you use the invoices, reports
          and VAT figures findoSoft produces. findoSoft provides tools to help you meet UAE VAT and accounting
          requirements. It does not provide tax, accounting or legal advice, and you remain responsible for your
          own filings and compliance.
        </P>
      </>
    ),
  },
  {
    id: "uptime",
    title: "Uptime and availability",
    body: (
      <P>
        We work to keep findoSoft available and reliable, but we do not guarantee that it will be uninterrupted
        or error-free. We may carry out maintenance from time to time, which can affect availability.
      </P>
    ),
  },
  {
    id: "support",
    title: "Support scope",
    body: (
      <>
        <P>
          Support is provided through the built-in Support Tickets in the portal and by email at{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className={linkCls}>
            {SUPPORT_EMAIL}
          </a>
          . Existing customers should raise a ticket from the portal.
        </P>
        <P>
          Support covers using findoSoft: setup, features, imports, and problems with the service. It does not
          cover accounting, tax or legal advice, or custom development.
        </P>
      </>
    ),
  },
  {
    id: "ending",
    title: "Ending your account",
    body: (
      <P>
        You may stop using findoSoft at any time. We may suspend or end access to an account that breaches these
        Terms.
      </P>
    ),
  },
  {
    id: "changes",
    title: "Changes to these Terms",
    body: (
      <P>
        We may update these Terms from time to time. The &quot;Last updated&quot; date at the top shows when they
        last changed. Continuing to use findoSoft after a change means you accept the updated Terms.
      </P>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalDocument
      title="Terms of Service"
      intro="The terms that apply when you use the findoSoft website and the cloud ERP at erp.findosoft.com."
      sections={SECTIONS}
      other={{ href: "/privacy", label: "Privacy Policy" }}
    />
  );
}