import PurchasesTable from "@/components/orders/PurchasesTable";

// The overview links here with ?view=shipped or ?view=toReview
export default async function OrdersPage({
  searchParams,
}: PageProps<"/dashboard/user/orders">) {
  const { view } = await searchParams;

  return (
    <PurchasesTable
      key={String(view)}
      basePath="/dashboard/user/orders"
      initialView={view === "shipped" || view === "toReview" ? view : ""}
    />
  );
}
