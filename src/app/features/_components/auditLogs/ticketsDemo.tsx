"use client";

import { useState, type FormEvent } from "react";

type Status = "Open" | "In progress" | "Resolved";
type Ticket = { id: string; subject: string; priority: string; status: Status; when: string };

const INITIAL: Ticket[] = [
  { id: "TKT-0031", subject: "Barcode scanner not reading batch labels", priority: "High", status: "In progress", when: "2 h ago" },
  { id: "TKT-0030", subject: "Help setting up VAT slabs", priority: "Normal", status: "Resolved", when: "Yesterday" },
  { id: "TKT-0029", subject: "3 rows flagged in Excel item import", priority: "Normal", status: "Resolved", when: "2 days ago" },
];

const statusTone: Record<Status, string> = {
  Open: "bg-amber-50 text-amber-700",
  "In progress": "bg-brand-cyan/15 text-brand-navy",
  Resolved: "bg-emerald-50 text-emerald-700",
};

export default function TicketsDemo() {
  const [tickets, setTickets] = useState(INITIAL);
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState("Normal");
  const [justAdded, setJustAdded] = useState<string | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const s = subject.trim();
    if (!s) return;
    const n = 31 + tickets.length - INITIAL.length + 1;
    const id = `TKT-${String(n).padStart(4, "0")}`;
    setTickets((t) => [{ id, subject: s, priority, status: "Open", when: "Just now" }, ...t]);
    setSubject("");
    setJustAdded(id);
  };

  return (
    <div>
      <form onSubmit={submit} className="rounded-xl border border-brand-gray/15 p-3">
        <p className="text-[11px] font-bold uppercase tracking-wider text-brand-gray">Raise a support request</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <input
            value={subject}
            maxLength={80}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Describe the issue…"
            aria-label="Ticket subject"
            className="min-w-0 flex-1 basis-48 rounded-lg border border-brand-gray/25 px-3 py-1.5 text-sm text-brand-navy outline-none focus:border-brand-cyan"
          />
          <select
            aria-label="Priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="rounded-lg border border-brand-gray/25 bg-white px-2.5 py-1.5 text-sm text-brand-navy outline-none focus:border-brand-cyan"
          >
            {["Low", "Normal", "High"].map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
          <button
            type="submit"
            disabled={!subject.trim()}
            className="rounded-lg bg-brand-navy px-4 py-1.5 text-sm font-bold text-white transition-colors hover:bg-brand-navy/90 disabled:opacity-40"
          >
            Raise ticket
          </button>
        </div>
        {justAdded && (
          <p className="mt-2 text-xs text-emerald-700" role="status">
            {justAdded} created. You can track it below.
          </p>
        )}
      </form>

      <p className="mb-2 mt-4 text-[11px] font-bold uppercase tracking-wider text-brand-gray">Your tickets</p>
      <ul className="space-y-2" aria-live="polite">
        {tickets.map((t) => (
          <li key={t.id} className="flex items-center gap-3 rounded-xl border border-brand-gray/15 px-3 py-2.5">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-brand-navy">{t.subject}</p>
              <p className="text-xs text-brand-gray">
                {t.id} · {t.priority} priority · {t.when}
              </p>
            </div>
            <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${statusTone[t.status]}`}>
              {t.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}