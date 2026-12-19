import type { Metadata } from "next";
import Link from "next/link";
import LegalDocument, { P, UL, linkCls, type LegalSection } from "../components/legal-document";
import { AUDIT_RETENTION, SUPPORT_EMAIL } from "../components/legal-config";

export const metadata: Metadata = {
  title: "Privacy Policy | findoSoft",
  description:
    "How findoSoft handles your data: you own it, it is encrypted, audit trails are kept, and we never sell it to third parties.",
};

// Drafted only from: data ownership, encryption, audit trail retention, no third-party data selling.
// TODO (legal review): specify encryption (in transit / at rest, standards), confirm export formats,
// confirm the service-provider sharing paragraph, add the legal entity name and applicable data-protection law.
const SECTIONS: LegalSection[] = [
  {
    id: "data-ownership",
    title: "Your data belongs to you",
    body: (
      <>
        <P>
          The business data you enter into findoSoft, such as items, batches, customers, vendors, invoices,
          purchases, ledgers and bank accounts, belongs to your company. We process it only to provide the
          service to you, and we do not claim ownership of it.
        </P>
        <P>You can export your data from the portal whenever you need to.</P>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    body: (
      <UL
        items={[
          "Account and company details you provide when you sign up and set up your company, such as your name, email address, company profile and tax registration number (TRN).",
          "Business records you create in the portal, such as invoices, stock and purchase records.",
          "Audit trail records of activity in your account (see below).",
          "Messages you send us through the contact form or a Support Ticket, including your name, company name, email, phone or WhatsApp number and message.",
          "Basic technical information needed to run and secure the service.",
        ]}
      />
    ),
  },
  {
    id: "how-we-use-information",
    title: "How we use information",
    body: (
      <UL
        items={[
          "To provide, run and support findoSoft for your company.",
          "To keep the service secure and to investigate problems.",
          "To respond to your enquiries and support requests.",
          "To improve the service.",
        ]}
      />
    ),
  },
  {
    id: "encryption",
    title: "Encryption and security",
    body: (
      <>
        <P>We use encryption to protect your data.</P>
        <P>
          Please keep your login details confidential, control who in your company has access, and tell us
          straight away if you suspect unauthorised access to your account.
        </P>
      </>
    ),
  },
  {
    id: "audit-trail",
    title: "Audit trail and retention",
    body: (
      <>
        <P>
          findoSoft keeps an account-level audit trail of activity in your company account: every create, update
          and delete, stock intake and adjustment, settings change, and CSV or print export. Each entry records
          who did it, when, and the before and after context.
        </P>
        <P>
          Audit trail records are kept for {AUDIT_RETENTION}. They exist so that your company has a complete
          history of what happened in its account and who did it.
        </P>
      </>
    ),
  },
  {
    id: "no-selling",
    title: "We do not sell your data",
    body: (
      <>
        <P>We do not sell your data, and we do not sell or rent personal information to third parties.</P>
        <P>
          We may share information with service providers who help us run findoSoft, such as hosting and
          infrastructure, only so that they can do that work for us, or where we are required to by law.
        </P>
      </>
    ),
  },
  {
    id: "your-choices",
    title: "Your choices and contact",
    body: (
      <P>
        To ask what information we hold about you, to have it corrected, or to raise a privacy concern, email{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`} className={linkCls}>
          {SUPPORT_EMAIL}
        </a>{" "}
        or use our{" "}
        <Link href="/contact" className={linkCls}>
          contact page
        </Link>
        . Existing customers can also raise a Support Ticket from the portal.
      </P>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <P>
        We may update this policy from time to time. The &quot;Last updated&quot; date at the top shows when it
        last changed.
      </P>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalDocument
      title="Privacy Policy"
      intro="How findoSoft handles information when you visit findosoft.com or use the findoSoft cloud ERP at erp.findosoft.com."
      sections={SECTIONS}
      other={{ href: "/terms", label: "Terms of Service" }}
    />
  );
}