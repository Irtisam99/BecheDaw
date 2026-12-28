"use client";

import { useState } from "react";
import DataTable from "@/components/dashboard/DataTable";
import FilterTabs from "@/components/dashboard/FilterTabs";
import PersonCell from "@/components/dashboard/PersonCell";
import SearchInput from "@/components/dashboard/SearchInput";
import StatusTag from "@/components/dashboard/StatusTag";
import Thumb from "@/components/dashboard/Thumb";
import { Button } from "@/components/ui/button";
import { useAction } from "@/hooks/useAction";
import { useList } from "@/hooks/useList";
import { formatDate, formatMoney, shortId } from "@/lib/format";
import type { Sale } from "@/lib/types";
import SaleButton from "./SaleButton";
import SaleSheet from "./SaleSheet";

const viewOptions = [
  { value: "", name: "All" },
  { value: "confirmed", name: "To ship" },
  { value: "shipped", name: "On the way" },
  { value: "delivered", name: "Delivered" },
  { value: "refund", name: "Refund requests" },
  { value: "pending", name: "Not paid" },
  { value: "cancelled", name: "Cancelled" },
  { value: "refunded", name: "Refunded" },
];

// Everything buyers ordered from this seller
export default function SalesTable({ initialView }: { initialView: string }) {
  const [view, setView] = useState(initialView);
  const [openId, setOpenId] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const list = useList<Sale>("/orders/sales", {
    status: view === "refund" ? "" : view,
    refund: view === "refund" ? "requested" : "",
  });

  // After shipping from the panel, the order can leave this view. Close it then.
  const action = useAction(() => {
    list.reload();
    if (view) setIsOpen(false);
  });

  const openSale = (sale: Sale) => {
    setOpenId(sale._id);
    setIsOpen(true);
  };

  return (
    <div className="space-y-4">
      <FilterTabs
        label="Which sales"
        options={viewOptions}
        value={view}
        onChange={setView}
      />
      <SearchInput
        placeholder="Search item, buyer or order ID"
        value={list.text}
        onChange={list.changeText}
      />

      <DataTable
        list={{ ...list, isFiltered: Boolean(list.text) }}
        empty={
          view
            ? { title: "Nothing here", text: "No sale is in this step now." }
            : {
                title: "No sales yet",
                text: "When someone buys your item, you see it here.",
              }
        }
        columns={[
          {
            title: "Order",
            cell: (sale) => (
              <div className="flex min-w-0 items-center gap-3">
                <Thumb src={sale.listing?.images?.[0]} />
                <div className="min-w-0">
                  <p className="truncate font-semibold">
                    {sale.listing?.title ?? "Removed listing"}
                  </p>
                  <p className="truncate text-sm text-muted-foreground">
                    {shortId(sale._id)}, {formatDate(sale.createdAt)}
                  </p>
                </div>
              </div>
            ),
          },
          {
            title: "Buyer",
            cell: (sale) => (
              <PersonCell
                name={sale.buyer?.name}
                image={sale.buyer?.profileImage}
              />
            ),
          },
          {
            title: "Amount",
            cell: (sale) => (
              <span className="font-semibold tabular-nums">
                {formatMoney(sale.amount)}
              </span>
            ),
          },
          {
            title: "Payment",
            cell: (sale) => <StatusTag status={sale.paymentStatus} />,
          },
          {
            title: "Status",
            cell: (sale) => <StatusTag status={sale.status} />,
          },
          {
            title: "Actions",
            isRight: true,
            cell: (sale) => (
              <span className="inline-flex flex-wrap justify-end gap-2">
                <SaleButton sale={sale} action={action} />
                <Button
                  variant="outline"
                  onClick={() => openSale(sale)}
                  className="h-10 px-3.5 text-base"
                >
                  Details
                </Button>
              </span>
            ),
          },
        ]}
      />

      <SaleSheet
        sale={list.data?.items.find((sale) => sale._id === openId)}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        action={action}
      />
      {action.dialog}
    </div>
  );
}
