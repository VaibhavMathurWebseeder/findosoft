import type { Metadata } from "next";
import ContactForm from "./_components/contactForm"
import ContactChannels from "./_components/contactChannels"
import ExistingCustomerCallout from "./_components/existingCustomerCallout"

export const metadata: Metadata = {
  title: "Contact | findoSoft",
  description:
    "Get in touch with findoSoft for sales and demos, free trial help, support or partnerships. Based in Dubai, UAE.",
};

export default function ContactPage() {
  return (
    <main>
      <header className="border-b border-brand-gray/10 bg-brand-navy/[0.03]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <h1 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
            Contact Us
          </h1>
        </div>
      </header>

      <section aria-label="Contact" className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-14 lg:px-8 lg:py-16">
          <div>
            <h2 className="mb-5 text-xl font-bold text-brand-navy sm:text-2xl">Send us a message</h2>
            <ContactForm />
          </div>
          <ContactChannels />
        </div>
      </section>

      <ExistingCustomerCallout />
    </main>
  );
}