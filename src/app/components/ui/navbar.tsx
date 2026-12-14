"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from '../../Images/logo-full.svg'
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const LOGIN_URL = "https://erp.findosoft.com/login";
const SIGNUP_URL = "https://erp.findosoft.com/signup";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-gray/15 bg-white/90 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <Link href="/" aria-label="findoSoft home" className="flex items-center">
          <Image
            src={logo}
            alt="GBR Findole Management Consultants"
            width={141}
            height={44}
            priority
            className="h-11 w-auto"
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={isActive(href) ? "page" : undefined}
                className={`text-sm font-medium transition-colors ${
                  isActive(href)
                    ? "text-brand-navy underline decoration-brand-cyan decoration-2 underline-offset-8"
                    : "text-brand-gray hover:text-brand-navy"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={LOGIN_URL}
            className="rounded-lg border border-brand-navy px-4 py-2 text-sm font-medium text-brand-navy transition-colors hover:bg-brand-navy/5"
          >
            Login
          </a>
          <a
            href={SIGNUP_URL}
            className="rounded-lg bg-brand-navy px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-brand-navy/90"
          >
            Start Free Trial
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex items-center justify-center rounded-md p-2 text-brand-navy hover:bg-brand-navy/5 md:hidden"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="border-t border-brand-gray/15 bg-white md:hidden">
          <ul className="space-y-1 px-4 py-3">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isActive(href) ? "page" : undefined}
                  className={`block rounded-md px-3 py-2 text-base font-medium ${
                    isActive(href)
                      ? "bg-brand-cyan/10 text-brand-navy"
                      : "text-brand-gray hover:bg-brand-navy/5"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2 border-t border-brand-gray/15 px-4 py-4">
            <a
              href={LOGIN_URL}
              className="rounded-lg border border-brand-navy px-4 py-2 text-center text-sm font-medium text-brand-navy"
            >
              Login
            </a>
            <a
              href={SIGNUP_URL}
              className="rounded-lg bg-brand-navy px-4 py-2 text-center text-sm font-bold text-white"
            >
              Start Free Trial
            </a>
          </div>
        </div>
      )}
    </header>
  );
}