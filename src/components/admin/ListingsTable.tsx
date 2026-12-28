"use client";

import { useState } from "react";
import { Check, Star, StarOff, Trash2, X } from "lucide-react";
import DataTable from "@/components/dashboard/DataTable";
import FilterTabs from "@/components/dashboard/FilterTabs";
import RowMenu, { type RowMenuItem } from "@/components/dashboard/RowMenu";
import SearchInput from "@/components/dashboard/SearchInput";
import SelectFilter from "@/components/dashboard/SelectFilter";
import StatusTag from "@/components/dashboard/StatusTag";
import Thumb from "@/components/dashboard/Thumb";
import { useAction } from "@/hooks/useAction";
import { useApi } from "@/hooks/useApi";
import { useList } from "@/hooks/useList";
import { formatDate, formatMoney } from "@/lib/format";
import type { Category, Listing } from "@/lib/types";
import DecisionButtons from "./DecisionButtons";

const statusOptions = [
  { value: "", name: "All" },
  { value: "pending", name: "Pending" },
  { value: "active", name: "Active" },
  { value: "sold", name: "Sold" },
  { value: "rejected", name: "Rejected" },
];

const sortOptions = [
  { value: "newest", name: "Newest first" },
  { value: "oldest", name: "Oldest first" },
  { value: "price-low", name: "Price: low to high" },
  { value: "price-high", name: "Price: high to low" },
  { value: "views", name: "Most viewed" },
];

export default function ListingsTable({
  initialStatus,
}: {
  initialStatus: string;
}) {
  const [status, setStatus] = useState(initialStatus);
  const [categoryId, setCategoryId] = useState("");
  const [sort, setSort] = useState("newest");
  const categories = useApi<Category[]>("/categories/all");
  const list = useList<Listing>("/listings/all", { status, categoryId, sort });
  const { run, ask, isBusy, dialog } = useAction(list.reload);

  const approve = (listing: Listing) =>
    run({
      path: `/listings/${listing._id}/status`,
      method: "PATCH",
      body: { status: "active" },
      success: `"${listing.title}" is live`,
    });

  const reject = (listing: Listing) =>
    ask({
      title: `Reject "${listing.title}"?`,
      text: "Buyers will not see it. The seller gets a message about it.",
      button: "Reject listing",
      path: `/listings/${listing._id}/status`,
      method: "PATCH",
      body: { status: "rejected" },
      success: `"${listing.title}" was rejected`,
    });

  const feature = (listing: Listing) =>
    run({
      path: `/listings/${listing._id}/featured`,
      method: "PATCH",
      body: { isFeatured: !listing.isFeatured },
      success: listing.isFeatured
        ? `"${listing.title}" is not featured any more`
        : `"${listing.title}" is featured`,
    });

  const remove = (listing: Listing) =>
    ask({
      title: `Remove "${listing.title}"?`,
      text: "It is deleted for good. To only hide it, reject it instead.",
      button: "Remove listing",
      path: `/listings/${listing._id}`,
      method: "DELETE",
      success: `"${listing.title}" was removed`,
    });

  // The menu depends on the listing's status now.
  const getMenuItems = (listing: Listing) => {
    const items: RowMenuItem[] = [];

    if (listing.status === "active") {
      items.push(
        {
          name: listing.isFeatured ? "Stop featuring" : "Feature",
          icon: listing.isFeatured ? StarOff : Star,
          onClick: () => feature(listing),
        },
        { name: "Reject", icon: X, onClick: () => reject(listing) }
      );
    }
    if (listing.status === "rejected") {
      items.push({ name: "Approve", icon: Check, onClick: () => approve(listing) });
    }

    items.push({
      name: "Remove",
      icon: Trash2,
      isDanger: true,
      onClick: () => remove(listing),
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
      <div className="flex flex-wrap gap-3">
        <SearchInput
          placeholder="Search title or place"
          value={list.text}
          onChange={list.changeText}
        />
        <SelectFilter
          label="Category"
          value={categoryId}
          onChange={setCategoryId}
          options={[
            { value: "", name: "Every category" },
            ...(categories.data ?? []).map((category) => ({
              value: category._id,
              name: category.name,
            })),
          ]}
        />
        <SelectFilter
          label="Sort by"
          options={sortOptions}
          value={sort}
          onChange={setSort}
        />
      </div>

      <DataTable
        list={{
          ...list,
          isFiltered: Boolean(list.text || categoryId),
        }}
        empty={{
          title: status ? `No ${status} listings` : "No listings yet",
          text: "Products from sellers will show up here for you to review.",
        }}
        columns={[
          {
            title: "Listing",
            cell: (listing) => (
              <div className="flex min-w-0 items-center gap-3">
                <Thumb src={listing.images[0]} />
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 font-semibold">
                    <span className="truncate">{listing.title}</span>
                    {listing.isFeatured && (
                      <Star
                        aria-label="Featured"
                        className="size-4 shrink-0 fill-marigold text-marigold"
                      />
                    )}
                  </p>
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
            title: "Seller",
            cell: (listing) => listing.seller?.name ?? "Deleted account",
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
              <span className="inline-flex items-center gap-1">
                {listing.status === "pending" && (
                  <DecisionButtons
                    isBusy={isBusy}
                    onApprove={() => approve(listing)}
                    onReject={() => reject(listing)}
                  />
                )}
                <RowMenu label={listing.title} items={getMenuItems(listing)} />
              </span>
            ),
          },
        ]}
      />
      {dialog}
    </div>
  );
}
