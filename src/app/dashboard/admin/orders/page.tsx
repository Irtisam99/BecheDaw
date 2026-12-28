import OrdersTable from "@/components/admin/OrdersTable";

// The overview links here with ?refund=requested
export default async function AdminOrdersPage({
  searchParams,
}: PageProps<"/dashboard/admin/orders">) {
  const { refund } = await searchParams;

  return (
    <OrdersTable key={String(refund)} initialRefund={refund === "requested" ? "requested" : ""} />
  );
}
