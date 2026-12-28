"use client";

import { useState } from "react";
import Link from "next/link";
import DataTable from "@/components/dashboard/DataTable";
import FilterTabs from "@/components/dashboard/FilterTabs";
import SearchInput from "@/components/dashboard/SearchInput";
import StatusTag from "@/components/dashboard/StatusTag";
import Thumb from "@/components/dashboard/Thumb";
import { Button, buttonVariants } from "@/components/ui/button";
import { useList } from "@/hooks/useList";
import { formatDate, formatMoney, shortId } from "@/lib/format";
import type { Order } from "@/lib/types";
import { cn } from "@/lib/utils";
import {
  canCancel,
  canPay,
  canReceive,
  canReview,
  useOrderActions,
} from "./useOrderActions";

const viewOptions = [
  { value: "", name: "All" },
  { value: "pending", name: "Not paid" },
  { value: "confirmed", name: "Confirmed" },
  { value: "shipped", name: "On the way" },
  { value: "delivered", name: "Delivered" },
  { value: "toReview", name: "To review" },
  { value: "cancelled", name: "Cancelled" },
  { value: "refunded", name: "Refunded" },
];

type PurchasesTableProps = {
  basePath: string; // buyers and sellers have this page at another address
  initialView?: string;
};

// Everything one person bought
export default function PurchasesTable({
  basePath,
  initialView = "",
}: PurchasesTableProps) {
  const [view, setView] = useState(initialView);
  const list = useList<Order>("/orders/mine", {
    status: view === "toReview" ? "" : view,
    toReview: view === "toReview" ? "true" : "",
  });
  const actions = useOrderActions(list.reload);

  return (
    <div className="space-y-4">
      <FilterTabs
        label="Which orders"
        options={viewOptions}
        value={view}
        onChange={setView}
      />
      <SearchInput
        placeholder="Search item, seller or order ID"
        value={list.text}
        onChange={list.changeText}
      />

      <DataTable
        list={{ ...list, isFiltered: Boolean(list.text) }}
        empty={
          view
            ? { title: "Nothing here", text: "No order is in this step now." }
            : {
                title: "No orders yet",
                text: "When you buy something, you can follow it here.",
              }
        }
        columns={[
          {
            title: "Order",
            cell: (order) => (
              <div className="flex min-w-0 items-center gap-3">
                <Thumb src={order.listing?.images?.[0]} />
                <div className="min-w-0">
                  <Link
                    href={`${basePath}/${order._id}`}
                    className="block truncate font-semibold underline-offset-4 hover:text-primary hover:underline"
                  >
                    {order.listing?.title ?? "Removed listing"}
                  </Link>
                  <p className="truncate text-sm text-muted-foreground">
                    {shortId(order._id)}, {formatDate(order.createdAt)}
                  </p>
                </div>
              </div>
            ),
          },
          {
            title: "Seller",
            cell: (order) => (
              <span className="truncate">
                {order.seller?.name ?? "Deleted account"}
              </span>
            ),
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
            title: "Actions",
            isRight: true,
            cell: (order) => (
              <span className="inline-flex gap-2">
                {canReceive(order) && (
                  <Button
                    onClick={() => actions.receive(order)}
                    className="h-10 px-3.5 text-base"
                  >
                    I got it
                  </Button>
                )}
                {canReview(order) && (
                  <Button
                    onClick={() => actions.review(order)}
                    className="h-10 px-3.5 text-base"
                  >
                    Review
                  </Button>
                )}
                {canPay(order) && (
                  <Link
                    href={`/checkout/${order.listingId}`}
                    className={cn(buttonVariants(), "h-10 px-3.5 text-base")}
                  >
                    Pay now
                  </Link>
                )}
                {canCancel(order) && (
                  <Button
                    variant="destructive"
                    onClick={() => actions.cancel(order)}
                    className="h-10 px-3.5 text-base"
                  >
                    Cancel
                  </Button>
                )}
                <Link
                  href={`${basePath}/${order._id}`}
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "h-10 px-3.5 text-base"
                  )}
                >
                  Details
                </Link>
              </span>
            ),
          },
        ]}
      />
      {actions.dialogs}
    </div>
  );
}
