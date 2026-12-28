"use client";

import { useList } from "@/hooks/useList";
import { formatDate, formatMoney, shortId } from "@/lib/format";
import type { Payment } from "@/lib/types";
import DataTable from "./DataTable";
import SearchInput from "./SearchInput";
import StatusTag from "./StatusTag";

type PaymentsTableProps = {
  path: "/payments/mine" | "/payments/income";
  emptyText: string;
};

// Payment history: what a buyer paid, or what a seller was paid
export default function PaymentsTable({ path, emptyText }: PaymentsTableProps) {
  const list = useList<Payment>(path);

  return (
    <div className="space-y-4">
      <SearchInput
        placeholder="Search transaction or item"
        value={list.text}
        onChange={list.changeText}
      />
      <DataTable
        list={list}
        empty={{ title: "No payments yet", text: emptyText }}
        columns={[
          {
            title: "Transaction",
            cell: (payment) => (
              <div className="min-w-0">
                <p className="truncate font-semibold">{payment.transactionId}</p>
                <p className="truncate text-sm text-muted-foreground">
                  {payment.listing?.title ?? "Removed listing"}
                </p>
              </div>
            ),
          },
          { title: "Order", cell: (payment) => shortId(payment.orderId) },
          { title: "Date", cell: (payment) => formatDate(payment.createdAt) },
          { title: "Method", cell: (payment) => payment.method },
          {
            title: "Amount",
            cell: (payment) => (
              <span className="font-semibold tabular-nums">
                {formatMoney(payment.amount)}
              </span>
            ),
          },
          {
            title: "Status",
            cell: (payment) => <StatusTag status={payment.status} />,
          },
        ]}
      />
    </div>
  );
}
