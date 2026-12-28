import ListingsTable from "@/components/admin/ListingsTable";

// The overview links here with ?status=pending
export default async function AdminListingsPage({
  searchParams,
}: PageProps<"/dashboard/admin/listings">) {
  const { status } = await searchParams;

  return <ListingsTable key={String(status)} initialStatus={status === "pending" ? "pending" : ""} />;
}
