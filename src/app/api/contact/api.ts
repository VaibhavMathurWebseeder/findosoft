import { NextResponse } from "next/server";

const INQUIRY_TYPES = ["Sales & Demo", "Free Trial Help", "Support", "Partnership"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

/**
 * Receives the contact form and forwards it as JSON to CONTACT_WEBHOOK_URL
 * (Slack/Teams incoming webhook, Zapier, n8n, Make, Formspree-style endpoint, or your own mailer).
 * Without that env var the route answers 503 so nothing is lost silently:
 * the form shows a "please email us" message instead.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: pretend success so bots learn nothing
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const msg = {
    name: clean(body.name, 100),
    company: clean(body.company, 100),
    email: clean(body.email, 150),
    phone: clean(body.phone, 30),
    inquiryType: clean(body.inquiryType, 40),
    message: clean(body.message, 2000),
  };

  if (!msg.name || !msg.message || !EMAIL_RE.test(msg.email) || !INQUIRY_TYPES.includes(msg.inquiryType)) {
    return NextResponse.json({ ok: false, error: "invalid_fields" }, { status: 400 });
  }

  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...msg,
        // plain-text field for webhook targets that expect one (e.g. Slack/Teams)
        text: `New findoSoft inquiry (${msg.inquiryType})\nName: ${msg.name}\nCompany: ${msg.company || "-"}\nEmail: ${msg.email}\nPhone: ${msg.phone || "-"}\n\n${msg.message}`,
        receivedAt: new Date().toISOString(),
      }),
    });
    if (!res.ok) throw new Error(String(res.status));
  } catch {
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}