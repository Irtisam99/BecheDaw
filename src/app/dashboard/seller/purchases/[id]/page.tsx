import OrderDetailsPage from "@/components/orders/OrderDetailsPage";

export default async function PurchasePage({
  params,
}: PageProps<"/dashboard/seller/purchases/[id]">) {
  const { id } = await params;

  return <OrderDetailsPage id={id} basePath="/dashboard/seller/purchases" />;
}
