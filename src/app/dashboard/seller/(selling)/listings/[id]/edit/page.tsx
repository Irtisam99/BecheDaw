import EditListing from "@/components/seller/EditListing";

export default async function EditListingPage({
  params,
}: PageProps<"/dashboard/seller/listings/[id]/edit">) {
  const { id } = await params;

  return <EditListing id={id} />;
}
