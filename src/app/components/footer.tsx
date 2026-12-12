import Image from "next/image";
import Link from "next/link";
import logo from "../Images/logo-full.svg"
import icon from "../Images/logo-icon.svg"

// TODO: replace with real contact details
const SUPPORT_EMAIL = "support@findosoft.com";
const PHONE_DISPLAY = "+971 00 000 0000";
const PHONE_TEL = "+971000000000";
const WHATSAPP_URL = "https://wa.me/971000000000";

const LOGIN_URL = "https://erp.findosoft.com/login";
const SIGNUP_URL = "https://erp.findosoft.com/signup";

const PRODUCT = [
  { label: "Features", href: "/features" },
  { label: "B2B Billing", href: "/features#b2b-billing" },
  { label: "B2C POS", href: "/features#b2c-pos" },
  { label: "Inventory & Batches", href: "/features#inventory" },
  { label: "Accounting & VAT", href: "/features#accounting-vat" },
  { label: "Audit Logs", href: "/features#audit-logs" },
];

const COMPANY = [
  { label: "About Us", href: "/about" },
  { label: "Pricing & Free Trial", href: "/pricing" },
  { label: "Contact Us", href: "/contact" },
];

const LEGAL = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

const linkClass = "text-sm text-white/70 transition-colors hover:text-white";
const headingClass = "mb-4 text-sm font-bold uppercase tracking-wider text-brand-cyan";

// Cached so the current date isn't read at request time during prerender
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  return (
    <footer className="bg-brand-navy">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {/* 1. Brand */}
          <div className="col-span-2 lg:col-span-2">
            <Link
              href="/"
              className="flex items-center gap-3 text-xl font-bold tracking-tight text-white"
            >
              {/* White tile keeps the icon's dark navy facets visible on the navy footer */}
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-white">
                <Image src={icon} alt="" width={20} height={33} />
              </span>
              <span>
                findo<span className="text-brand-cyan">Soft</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">
              Cloud ERP, B2B Invoicing, Inventory &amp; B2C POS built for UAE &amp; GCC
              businesses
            </p>
            <ul className="mt-4 space-y-2">
              <li>
                <a href={`mailto:${SUPPORT_EMAIL}`} className={linkClass}>
                  {SUPPORT_EMAIL}
                </a>
              </li>
              <li>
                <a href={`tel:${PHONE_TEL}`} className={linkClass}>
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* 2. Product */}
          <nav aria-label="Product">
            <h3 className={headingClass}>Product</h3>
            <ul className="space-y-2">
              {PRODUCT.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* 3. Company */}
          <nav aria-label="Company">
            <h3 className={headingClass}>Company</h3>
            <ul className="space-y-2">
              {COMPANY.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* 4. Portal Access */}
          <nav aria-label="Portal access">
            <h3 className={headingClass}>Portal Access</h3>
            <ul className="space-y-2">
              <li>
                <a href={LOGIN_URL} className={linkClass}>
                  Company Login
                </a>
              </li>
              <li>
                <a href={SIGNUP_URL} className={linkClass}>
                  Start Free Trial
                </a>
              </li>
            </ul>
          </nav>

          {/* 5. Legal */}
          <nav aria-label="Legal">
            <h3 className={headingClass}>Legal</h3>
            <ul className="space-y-2">
              {LEGAL.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-white/50">
          &copy; <CopyrightYear /> findoSoft. All rights reserved.
        </div>
      </div>
    </footer>
  );
}