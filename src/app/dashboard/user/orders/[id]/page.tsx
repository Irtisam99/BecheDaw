import OrderDetailsPage from "@/components/orders/OrderDetailsPage";

export default async function OrderPage({
  params,
}: PageProps<"/dashboard/user/orders/[id]">) {
  const { id } = await params;

  return <OrderDetailsPage id={id} basePath="/dashboard/user/orders" />;
}
