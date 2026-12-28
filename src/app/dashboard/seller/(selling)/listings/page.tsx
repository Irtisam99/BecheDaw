import ListingsTable from "@/components/seller/ListingsTable";

// The overview links here with ?status=rejected
export default async function SellerListingsPage({
  searchParams,
}: PageProps<"/dashboard/seller/listings">) {
  const { status } = await searchParams;

  return (
    <ListingsTable
      key={String(status)}
      initialStatus={status === "rejected" ? "rejected" : ""}
    />
  );
}
