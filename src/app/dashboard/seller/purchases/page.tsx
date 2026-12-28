import PurchasesTable from "@/components/orders/PurchasesTable";

// Sellers can buy too. This is the same list that buyers have.
export default function PurchasesPage() {
  return <PurchasesTable basePath="/dashboard/seller/purchases" />;
}
