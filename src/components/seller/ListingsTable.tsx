"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, Pencil, Plus, Trash2 } from "lucide-react";
import DataTable from "@/components/dashboard/DataTable";
import FilterTabs from "@/components/dashboard/FilterTabs";
import RowMenu, { type RowMenuItem } from "@/components/dashboard/RowMenu";
import SearchInput from "@/components/dashboard/SearchInput";
import StatusTag from "@/components/dashboard/StatusTag";
import Thumb from "@/components/dashboard/Thumb";
import { buttonVariants } from "@/components/ui/button";
import { useAction } from "@/hooks/useAction";
import { useList } from "@/hooks/useList";
import { formatDate, formatMoney } from "@/lib/format";
import type { Listing } from "@/lib/types";
import { cn } from "@/lib/utils";

const statusOptions = [
  { value: "", name: "All" },
  { value: "active", name: "Active" },
  { value: "pending", name: "Pending" },
  { value: "sold", name: "Sold" },
  { value: "rejected", name: "Rejected" },
];

export default function ListingsTable({
  initialStatus,
}: {
  initialStatus: string;
}) {
  const router = useRouter();
  const [status, setStatus] = useState(initialStatus);
  const list = useList<Listing>("/listings/mine", { status });
  const { ask, dialog } = useAction(list.reload);

  const getMenuItems = (listing: Listing) => {
    const items: RowMenuItem[] = [];

    // A sold item stays as the buyer saw it.
    if (listing.status !== "sold") {
      items.push({
        name: "Edit",
        icon: Pencil,
        onClick: () =>
          router.push(`/dashboard/seller/listings/${listing._id}/edit`),
      });
    }

    items.push({
      name: "Delete",
      icon: Trash2,
      isDanger: true,
      onClick: () =>
        ask({
          title: `Delete "${listing.title}"?`,
          text: "Buyers will not find it any more. Old orders of this item stay in your sales.",
          button: "Delete listing",
          path: `/listings/mine/${listing._id}`,
          method: "DELETE",
          success: `"${listing.title}" was deleted`,
        }),
    });
    return items;
  };

  return (
    <div className="space-y-4">
      <FilterTabs
        label="Listing status"
        options={statusOptions}
        value={status}
        onChange={setStatus}
      />
      <div className="flex flex-wrap justify-between gap-3">
        <SearchInput
          placeholder="Search title or place"
          value={list.text}
          onChange={list.changeText}
        />
        <Link
          href="/dashboard/seller/listings/create"
          className={cn(buttonVariants(), "h-11 gap-2 px-5 text-base")}
        >
          <Plus />
          Add a listing
        </Link>
      </div>

      <DataTable
        list={{ ...list, isFiltered: Boolean(list.text) }}
        empty={
          status
            ? { title: `No ${status} listings`, text: "Nothing is here now." }
            : {
                title: "No listings yet",
                text: "Add your first item. An admin checks it before buyers see it.",
              }
        }
        columns={[
          {
            title: "Listing",
            cell: (listing) => (
              <div className="flex min-w-0 items-center gap-3">
                <Thumb src={listing.images[0]} />
                <div className="min-w-0">
                  <p className="truncate font-semibold">{listing.title}</p>
                  <p className="truncate text-sm text-muted-foreground">
                    {listing.category?.name ?? "No category"}, {listing.location}
                  </p>
                </div>
              </div>
            ),
          },
          {
            title: "Price",
            cell: (listing) => (
              <span className="font-semibold tabular-nums">
                {formatMoney(listing.price)}
              </span>
            ),
          },
          {
            title: "Views",
            cell: (listing) => (
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Eye className="size-4 text-muted-foreground" />
                {listing.views}
              </span>
            ),
          },
          { title: "Added", cell: (listing) => formatDate(listing.createdAt) },
          {
            title: "Status",
            cell: (listing) => <StatusTag status={listing.status} />,
          },
          {
            title: "Actions",
            isRight: true,
            cell: (listing) => (
              <RowMenu label={listing.title} items={getMenuItems(listing)} />
            ),
          },
        ]}
      />
      {dialog}
    </div>
  );
}
