import PaymentsTable from "@/components/dashboard/PaymentsTable";

export default function PaymentsPage() {
  return (
    <PaymentsTable
      path="/payments/mine"
      emptyText="When you pay for an order, the payment shows up here."
    />
  );
}
