import type { ReactNode } from "react";
import PartiesDemo from "./partiesDemo"

/* ---------- sample data for the mockups (AED) ---------- */

const ITEMS = [
  { code: "RC-5001", name: "Basmati Rice 5kg", unit: "Bag", cost: "18.50", price: "24.00", reorder: 50, category: "Grains", maker: "Gulf Agro" },
  { code: "OL-1802", name: "Sunflower Oil 1.8L", unit: "Btl", cost: "11.20", price: "14.50", reorder: 30, category: "Oils", maker: "Sunrise Foods" },
  { code: "SG-2003", name: "Sugar 2kg", unit: "Pack", cost: "5.40", price: "7.25", reorder: 60, category: "Staples", maker: "Al Khaleej" },
  { code: "TE-1004", name: "Tea 100 Bags", unit: "Box", cost: "6.10", price: "8.50", reorder: 40, category: "Beverages", maker: "Royal Leaf" },
];

const BATCHES = [
  { no: "B-2288", mfg: "10 Jan 2026", exp: "09 Jan 2027", qty: 96, near: true },
  { no: "B-2301", mfg: "03 Apr 2026", exp: "02 Apr 2027", qty: 480, near: false },
  { no: "B-2317", mfg: "15 Aug 2026", exp: "14 Aug 2027", qty: 600, near: false },
];

const PRICE_UPDATES = [
  { code: "RC-5001", name: "Basmati Rice 5kg", from: "24.00", to: "25.00", pct: "+4.2%" },
  { code: "OL-1802", name: "Sunflower Oil 1.8L", from: "14.50", to: "15.25", pct: "+5.2%" },
  { code: "SG-2003", name: "Sugar 2kg", from: "7.25", to: "7.25", pct: "No change" },
];

/* ---------- pieces ---------- */

function Tick() {
  return (
    <svg className="mt-1 h-4 w-4 shrink-0 text-brand-cyan" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 011.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-brand-gray/20 bg-white shadow-xl shadow-brand-navy/10">
      <div className="flex items-center gap-2 border-b border-brand-gray/15 bg-brand-navy/[0.03] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-brand-gray/30" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-gray/30" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-gray/30" />
        <span className="ml-3 text-xs font-medium text-brand-gray">{title}</span>
        <span className="ml-auto text-[11px] text-brand-gray/70">Sample data</span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

function Row({
  title,
  points,
  flip = false,
  children,
}: {
  title: string;
  points: string[];
  flip?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`grid grid-cols-1 items-center gap-8 lg:gap-12 ${
        flip ? "lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]" : "lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
      }`}
    >
      <div className={flip ? "lg:order-2" : ""}>
        <h3 className="text-xl font-bold text-brand-navy sm:text-2xl">{title}</h3>
        <ul className="mt-4 space-y-2.5">
          {points.map((p) => (
            <li key={p} className="flex gap-2.5 text-base leading-6 text-brand-navy">
              <Tick />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className={flip ? "lg:order-1" : ""}>{children}</div>
    </div>
  );
}

const th = "whitespace-nowrap px-2.5 py-2 font-medium";
const td = "whitespace-nowrap px-2.5 py-2.5";

/* ---------- section ---------- */

export default function InventoryMasters() {
  return (
    <section
      id="inventory"
      aria-labelledby="inventory-heading"
      className="scroll-mt-20 border-t border-brand-gray/10 bg-brand-navy/[0.03]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <p className="text-sm font-bold uppercase tracking-wider text-brand-cyan">Module 2</p>
        <h2
          id="inventory-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl lg:text-4xl"
        >
          Masters &amp; Inventory Control
        </h2>

        <div className="mt-12 space-y-16 lg:space-y-20">
          {/* Items & Products */}
          <Row
            title="Items & Products"
            points={[
              "SKU/product code–first display",
              "Cost/selling prices",
              "Reorder points",
              "Units, categories, manufacturers",
            ]}
          >
            <Frame title="findoSoft · Items">
              <div className="overflow-x-auto rounded-xl border border-brand-gray/15">
                <table className="w-full text-left text-xs">
                  <thead className="bg-brand-navy/[0.04] text-brand-gray">
                    <tr>
                      {["Code", "Item", "Unit", "Cost", "Price", "Reorder", "Category", "Manufacturer"].map((h) => (
                        <th key={h} className={th}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-gray/10 text-brand-navy">
                    {ITEMS.map((i) => (
                      <tr key={i.code}>
                        <td className={`${td} font-bold`}>{i.code}</td>
                        <td className={td}>{i.name}</td>
                        <td className={td}>{i.unit}</td>
                        <td className={td}>{i.cost}</td>
                        <td className={td}>{i.price}</td>
                        <td className={td}>{i.reorder}</td>
                        <td className={td}>{i.category}</td>
                        <td className={td}>{i.maker}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Frame>
          </Row>

          {/* Batches & Stock Intake */}
          <Row
            flip
            title="Batches & Stock Intake"
            points={[
              "Manufacturing date, expiry date, batch numbers",
              "FIFO consumption",
              "Near-expiry tracking",
            ]}
          >
            <Frame title="findoSoft · Batches · Sunflower Oil 1.8L (OL-1802)">
              <div className="overflow-x-auto rounded-xl border border-brand-gray/15">
                <table className="w-full text-left text-xs">
                  <thead className="bg-brand-navy/[0.04] text-brand-gray">
                    <tr>
                      {["FIFO", "Batch no.", "Mfg date", "Expiry date", "Qty", "Status"].map((h) => (
                        <th key={h} className={th}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-gray/10 text-brand-navy">
                    {BATCHES.map((b, i) => (
                      <tr key={b.no}>
                        <td className={td}>
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-navy text-[11px] font-bold text-white">
                            {i + 1}
                          </span>
                        </td>
                        <td className={`${td} font-bold`}>{b.no}</td>
                        <td className={td}>{b.mfg}</td>
                        <td className={td}>{b.exp}</td>
                        <td className={td}>{b.qty}</td>
                        <td className={td}>
                          {b.near ? (
                            <span className="rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-medium text-red-700">
                              Near expiry
                            </span>
                          ) : (
                            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                              OK
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-brand-gray">
                Sales draw from batch 1 first, then 2, then 3 (First In, First Out).
              </p>
            </Frame>
          </Row>

          {/* Parties */}
          <Row
            title="Parties"
            points={[
              "Dedicated pages & detail views for Customers, Vendors, and Manufacturers with transaction history.",
            ]}
          >
            <Frame title="findoSoft · Parties">
              <PartiesDemo />
            </Frame>
          </Row>

          {/* Bulk Operations */}
          <Row flip title="Bulk Operations" points={["Excel bulk import for items", "Bulk price updates"]}>
            <Frame title="findoSoft · Bulk import">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-brand-cyan/60 bg-brand-cyan/5 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600 text-sm font-bold text-white">
                    X
                  </span>
                  <div>
                    <p className="text-sm font-medium text-brand-navy">items_import.xlsx</p>
                    <p className="text-xs text-brand-gray">142 rows ready · 3 need review</p>
                  </div>
                </div>
                <span className="rounded-lg bg-brand-navy px-3 py-1.5 text-xs font-bold text-white">Import items</span>
              </div>

              <p className="mb-2 mt-5 text-[11px] font-bold uppercase tracking-wider text-brand-gray">
                Bulk price update · preview
              </p>
              <div className="overflow-x-auto rounded-xl border border-brand-gray/15">
                <table className="w-full text-left text-xs">
                  <thead className="bg-brand-navy/[0.04] text-brand-gray">
                    <tr>
                      {["Code", "Item", "Old price", "New price", "Change"].map((h) => (
                        <th key={h} className={th}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-gray/10 text-brand-navy">
                    {PRICE_UPDATES.map((u) => (
                      <tr key={u.code}>
                        <td className={`${td} font-bold`}>{u.code}</td>
                        <td className={td}>{u.name}</td>
                        <td className={`${td} text-brand-gray line-through`}>{u.from}</td>
                        <td className={`${td} font-medium`}>{u.to}</td>
                        <td className={`${td} text-xs ${u.pct.startsWith("+") ? "text-emerald-700" : "text-brand-gray"}`}>
                          {u.pct}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Frame>
          </Row>
        </div>
      </div>
    </section>
  );
}