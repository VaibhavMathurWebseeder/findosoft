import type { ReactNode } from "react";

// TODO: replace with the real details (same values as the footer)
const SUPPORT_EMAIL = "support@findosoft.com";
const PHONE_DISPLAY = "+971 00 000 0000";
const PHONE_TEL = "+971000000000";
const WHATSAPP_URL = "https://wa.me/971000000000";
const OFFICE = "Dubai, UAE";
// TODO: confirm business hours
const HOURS = "Monday – Friday, 9:00 AM – 6:00 PM (GST)";

const svg = {
  className: "h-5 w-5",
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const link = "font-medium text-brand-navy underline decoration-brand-cyan underline-offset-4 hover:text-brand-cyan";

function Channel({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-4 rounded-xl border border-brand-gray/15 bg-white p-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-navy text-white">
        {icon}
      </span>
      <div className="min-w-0">
        <h3 className="text-xs font-bold uppercase tracking-wider text-brand-gray">{title}</h3>
        <div className="mt-1 break-words text-sm leading-6 text-brand-navy">{children}</div>
      </div>
    </li>
  );
}

export default function ContactChannels() {
  return (
    <div>
      <h2 className="text-xl font-bold text-brand-navy sm:text-2xl">Direct Channels</h2>
      <ul className="mt-5 space-y-3">
        <Channel
          title="Support Email"
          icon={
            <svg {...svg}>
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7l9 6 9-6" />
            </svg>
          }
        >
          <a href={`mailto:${SUPPORT_EMAIL}`} className={link}>
            {SUPPORT_EMAIL}
          </a>
        </Channel>

        <Channel
          title="Phone / WhatsApp"
          icon={
            <svg {...svg}>
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
            </svg>
          }
        >
          <a href={`tel:${PHONE_TEL}`} className={link}>
            {PHONE_DISPLAY}
          </a>
          <span className="mx-2 text-brand-gray">·</span>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={link}>
            WhatsApp
          </a>
        </Channel>

        <Channel
          title="Office Location"
          icon={
            <svg {...svg}>
              <path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
          }
        >
          {OFFICE}
        </Channel>

        <Channel
          title="Business Hours"
          icon={
            <svg {...svg}>
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
          }
        >
          {HOURS}
        </Channel>
      </ul>
    </div>
  );
}