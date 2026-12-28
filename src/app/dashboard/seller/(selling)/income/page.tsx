import PaymentsTable from "@/components/dashboard/PaymentsTable";

export default function IncomePage() {
  return (
    <PaymentsTable
      path="/payments/income"
      emptyText="When a buyer pays for your item, the payment shows up here."
    />
  );
}
