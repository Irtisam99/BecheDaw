import SellersPage from "@/components/admin/SellersPage";

// The overview links here with ?view=applications or ?status=pending
export default async function AdminSellersPage({
  searchParams,
}: PageProps<"/dashboard/admin/sellers">) {
  const { view, status } = await searchParams;

  return (
    <SellersPage
      key={`${view} ${status}`}
      initialView={view === "applications" ? "applications" : "sellers"}
      initialStatus={status === "pending" ? "pending" : ""}
    />
  );
}
