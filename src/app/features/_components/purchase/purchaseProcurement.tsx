import { Frame } from "../Sales/moduleUI"
import RateCompare from"./rateCompare";

const CAPABILITIES = [
  "Purchase Orders (POs)",
  "Purchase Bills",
  "Purchase Returns",
  "Payable tracking",
  "Vendor Rate Comparison",
];

const FLOW = [
  { type: "Purchase Order", no: "PO-0087", detail: "Gulf Agro Supplies · AED 22,400", status: "Received", tone: "bg-emerald-50 text-emerald-700" },
  { type: "Purchase Bill", no: "PB-0112", detail: "Against PO-0087 · AED 22,400", status: "Paid", tone: "bg-emerald-50 text-emerald-700" },
  { type: "Purchase Return", no: "PR-0009", detail: "Damaged goods · AED 640", status: "Credited", tone: "bg-brand-cyan/15 text-brand-navy" },
];

const PAYABLES = [
  { bill: "PB-0113", vendor: "Sunrise Foods", due: "18 Dec", amount: 38900 },
  { bill: "PB-0111", vendor: "Gulf Agro Supplies", due: "26 Dec", amount: 6200 },
  { bill: "PB-0109", vendor: "Al Khaleej Trading", due: "30 Dec", amount: 29400 },
];
const TOTAL_PAYABLE = PAYABLES.reduce((s, p) => s + p.amount, 0); // 74,500
const fmt = (n: number) => n.toLocaleString("en-US");

export default function PurchasesProcurement() {
  return (
    <section
      id="purchases"
      aria-labelledby="purchases-heading"
      className="scroll-mt-20 border-t border-brand-gray/10 bg-brand-navy/[0.03]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <p className="text-sm font-bold uppercase tracking-wider text-brand-cyan">Module 4</p>
        <h2
          id="purchases-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl lg:text-4xl"
        >
          Purchases &amp; Procurement
        </h2>

        <ul className="mt-6 flex flex-wrap gap-2">
          {CAPABILITIES.map((c) => (
            <li
              key={c}
              className="rounded-full border border-brand-navy/20 bg-white px-4 py-1.5 text-sm font-medium text-brand-navy"
            >
              {c}
            </li>
          ))}
        </ul>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-2">
          {/* Documents + payables */}
          <Frame title="findoSoft · Purchases">
            <p className="text-[11px] font-bold uppercase tracking-wider text-brand-gray">Purchase documents</p>
            <ol className="mt-2 space-y-2">
              {FLOW.map((f, i) => (
                <li key={f.no} className="relative flex items-center gap-3 rounded-xl border border-brand-gray/15 p-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-navy text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-brand-navy">
                      {f.type} <span className="font-medium text-brand-gray">· {f.no}</span>
                    </p>
                    <p className="truncate text-xs text-brand-gray">{f.detail}</p>
                  </div>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${f.tone}`}>
                    {f.status}
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-5 flex items-end justify-between">
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand-gray">Payable tracking</p>
              <p className="text-xs text-brand-gray">
                Total payable <span className="text-base font-bold text-brand-navy">AED {fmt(TOTAL_PAYABLE)}</span>
              </p>
            </div>
            <div className="mt-2 overflow-x-auto rounded-xl border border-brand-gray/15">
              <table className="w-full text-left text-xs">
                <thead className="bg-brand-navy/[0.04] text-brand-gray">
                  <tr>
                    {["Bill", "Vendor", "Due date", "Amount", "Status"].map((h) => (
                      <th key={h} className="whitespace-nowrap px-2.5 py-2 font-medium">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-gray/10 text-brand-navy">
                  {PAYABLES.map((p) => (
                    <tr key={p.bill}>
                      <td className="whitespace-nowrap px-2.5 py-2.5 font-bold">{p.bill}</td>
                      <td className="whitespace-nowrap px-2.5 py-2.5">{p.vendor}</td>
                      <td className="whitespace-nowrap px-2.5 py-2.5">{p.due}</td>
                      <td className="whitespace-nowrap px-2.5 py-2.5">AED {fmt(p.amount)}</td>
                      <td className="whitespace-nowrap px-2.5 py-2.5">
                        <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700">
                          Due
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Frame>

          {/* Rate comparison */}
          <Frame title="findoSoft · Vendor Rate Comparison">
            <RateCompare />
          </Frame>
        </div>
      </div>
    </section>
  );
}