import SalesTable from "@/components/seller/SalesTable";

// The overview links here with ?view=confirmed or ?view=refund
export default async function SalesPage({
  searchParams,
}: PageProps<"/dashboard/seller/sales">) {
  const { view } = await searchParams;

  return (
    <SalesTable
      key={String(view)}
      initialView={view === "confirmed" || view === "refund" ? view : ""}
    />
  );
}
