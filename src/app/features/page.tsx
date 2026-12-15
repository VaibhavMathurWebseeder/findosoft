import type { Metadata } from "next";
import DashboardBI from "./_components/dashboard/dashboardBI"
import InventoryMasters from "./_components/inventoryControl/inventory"
import SalesPos from "./_components/Sales/salesPos"
import PurchasesProcurement from "./_components/purchase/purchaseProcurement";
import AccountingVat from "./_components/accounting/accountingVat";


export const metadata: Metadata = {
  title: "Features | findoSoft",
  description:
    "A detailed look at every findoSoft module: dashboard, inventory, B2B billing, B2C POS, purchases, VAT accounting and audit logs.",
};

export default function FeaturesPage() {
  return (
    <main>
      <header className="border-b border-brand-gray/10 bg-brand-navy/3">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <h1 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
            Features
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-brand-gray sm:text-lg">
            A detailed look at every module in findoSoft.
          </p>
        </div>
      </header>

      <DashboardBI />
      <InventoryMasters/>
      <SalesPos/>
    <PurchasesProcurement/>
    <AccountingVat/>
  
    </main>
  );
}