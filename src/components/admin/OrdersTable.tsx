"use client";

import { useState } from "react";
import DataTable from "@/components/dashboard/DataTable";
import FilterTabs from "@/components/dashboard/FilterTabs";
import SearchInput from "@/components/dashboard/SearchInput";
import SelectFilter from "@/components/dashboard/SelectFilter";
import StatusTag from "@/components/dashboard/StatusTag";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAction } from "@/hooks/useAction";
import { useList } from "@/hooks/useList";
import { formatDate, formatMoney, shortId } from "@/lib/format";
import type { Order } from "@/lib/types";
import OrderSheet from "./OrderSheet";

const viewOptions = [
  { value: "", name: "All orders" },
  { value: "requested", name: "Refund requests" },
];

const statusOptions = [
  { value: "", name: "Every status" },
  { value: "pending", name: "Pending" },
  { value: "confirmed", name: "Confirmed" },
  { value: "shipped", name: "Shipped" },
  { value: "delivered", name: "Delivered" },
  { value: "cancelled", name: "Cancelled" },
  { value: "refunded", name: "Refunded" },
];

const paymentOptions = [
  { value: "", name: "Every payment" },
  { value: "unpaid", name: "Unpaid" },
  { value: "paid", name: "Paid" },
  { value: "failed", name: "Failed" },
  { value: "refunded", name: "Refunded" },
];

export default function OrdersTable({
  initialRefund,
}: {
  initialRefund: string;
}) {
  const [refund, setRefund] = useState(initialRefund);
  const [status, setStatus] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const list = useList<Order>("/orders/all", {
    refund,
    status,
    paymentStatus,
    from,
    to,
  });

  const [openOrder, setOpenOrder] = useState<Order>();
  const [isOpen, setIsOpen] = useState(false);

  // After a refund decision: close the panel and load the list again.
  const action = useAction(() => {
    setIsOpen(false);
    list.reload();
  });

  return (
    <div className="space-y-4">
      <FilterTabs
        label="Which orders"
        options={viewOptions}
        value={refund}
        onChange={setRefund}
      />
      <div className="flex flex-wrap gap-3">
        <SearchInput
          placeholder="Search order ID or person"
          value={list.text}
          onChange={list.changeText}
        />
        <SelectFilter
          label="Order status"
          options={statusOptions}
          value={status}
          onChange={setStatus}
        />
        <SelectFilter
          label="Payment status"
          options={paymentOptions}
          value={paymentStatus}
          onChange={setPaymentStatus}
        />
        <DateInput label="From" value={from} max={to} onChange={setFrom} />
        <DateInput label="To" value={to} min={from} onChange={setTo} />
      </div>

      <DataTable
        list={{
          ...list,
          isFiltered: Boolean(list.text || status || paymentStatus || from || to),
        }}
        empty={
          refund
            ? {
                title: "No refund requests",
                text: "When a buyer asks for their money back, it shows up here.",
              }
            : {
                title: "No orders yet",
                text: "Orders will show up here when buyers start to buy.",
              }
        }
        columns={[
          {
            title: "Order",
            cell: (order) => (
              <div className="min-w-0">
                <p className="truncate font-semibold">
                  {order.listing?.title ?? "Removed listing"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {shortId(order._id)}, {formatDate(order.createdAt)}
                </p>
              </div>
            ),
          },
          {
            title: "Buyer",
            cell: (order) => order.buyer?.name ?? "Deleted account",
          },
          {
            title: "Seller",
            cell: (order) => order.seller?.name ?? "Deleted account",
          },
          {
            title: "Amount",
            cell: (order) => (
              <span className="font-semibold tabular-nums">
                {formatMoney(order.amount)}
              </span>
            ),
          },
          {
            title: "Payment",
            cell: (order) => <StatusTag status={order.paymentStatus} />,
          },
          {
            title: "Status",
            cell: (order) => <StatusTag status={order.status} />,
          },
          {
            title: "Details",
            isRight: true,
            cell: (order) => (
              <Button
                variant="outline"
                onClick={() => {
                  setOpenOrder(order);
                  setIsOpen(true);
                }}
                className="h-10 px-4 text-base"
              >
                {order.refundStatus === "requested" ? "Review refund" : "Open"}
              </Button>
            ),
          },
        ]}
      />

      <OrderSheet
        order={openOrder}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        action={action}
      />
      {action.dialog}
    </div>
  );
}

type DateInputProps = {
  label: string;
  value: string;
  min?: string;
  max?: string;
  onChange: (value: string) => void;
};

function DateInput({ label, value, min, max, onChange }: DateInputProps) {
  return (
    <label className="flex items-center gap-2 text-muted-foreground max-sm:w-full">
      <span className="max-sm:w-12">{label}</span>
      <Input
        type="date"
        value={value}
        min={min}
        max={max}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 bg-card text-foreground max-sm:flex-1 sm:w-40 md:text-base"
      />
    </label>
  );
}
