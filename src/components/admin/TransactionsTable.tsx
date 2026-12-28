"use client";

import { useState } from "react";
import CountUp from "@/components/dashboard/CountUp";
import DataTable from "@/components/dashboard/DataTable";
import SearchInput from "@/components/dashboard/SearchInput";
import SelectFilter from "@/components/dashboard/SelectFilter";
import StatusTag from "@/components/dashboard/StatusTag";
import { useList } from "@/hooks/useList";
import { formatDate, formatMoney, shortId } from "@/lib/format";
import type { Payment } from "@/lib/types";

type Money = {
  money: { paid: number; pending: number; refunded: number; failed: number };
};

const statusOptions = [
  { value: "", name: "Every status" },
  { value: "paid", name: "Paid" },
  { value: "pending", name: "Pending" },
  { value: "refunded", name: "Refunded" },
  { value: "failed", name: "Failed" },
];

export default function TransactionsTable() {
  const [status, setStatus] = useState("");
  const list = useList<Payment, Money>("/payments/all", { status });
  const money = list.data?.money;

  return (
    <div className="space-y-4">
      {/* Money of the whole website. The filters below do not change it. */}
      <dl className="grid overflow-hidden rounded-xl border bg-card max-sm:divide-y sm:grid-cols-3 sm:divide-x">
        <MoneyBox name="Revenue" amount={money?.paid} />
        <MoneyBox name="Waiting for payment" amount={money?.pending} />
        <MoneyBox name="Refunded" amount={money?.refunded} />
      </dl>

      <div className="flex flex-wrap gap-3">
        <SearchInput
          placeholder="Search transaction or person"
          value={list.text}
          onChange={list.changeText}
        />
        <SelectFilter
          label="Payment status"
          options={statusOptions}
          value={status}
          onChange={setStatus}
        />
      </div>

      <DataTable
        list={list}
        empty={{
          title: "No transactions yet",
          text: "Every payment will show up here.",
        }}
        columns={[
          {
            title: "Transaction",
            cell: (payment) => (
              <div className="min-w-0">
                <p className="truncate font-semibold">{payment.transactionId}</p>
                <p className="text-sm text-muted-foreground">
                  {formatDate(payment.createdAt)}
                </p>
              </div>
            ),
          },
          { title: "Order", cell: (payment) => shortId(payment.orderId) },
          {
            title: "Buyer",
            cell: (payment) => payment.buyer?.name ?? "Deleted account",
          },
          {
            title: "Seller",
            cell: (payment) => payment.seller?.name ?? "Deleted account",
          },
          { title: "Method", cell: (payment) => payment.method },
          {
            title: "Status",
            cell: (payment) => <StatusTag status={payment.status} />,
          },
          {
            title: "Amount",
            isRight: true,
            cell: (payment) => (
              <span className="font-semibold tabular-nums">
                {formatMoney(payment.amount)}
              </span>
            ),
          },
        ]}
      />
    </div>
  );
}

function MoneyBox({ name, amount = 0 }: { name: string; amount?: number }) {
  return (
    <div className="p-5">
      <dt className="text-muted-foreground">{name}</dt>
      <dd className="mt-1 font-heading text-3xl font-bold">
        <CountUp value={amount} format={formatMoney} />
      </dd>
    </div>
  );
}
