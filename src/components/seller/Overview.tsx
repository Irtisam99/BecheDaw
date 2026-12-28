"use client";

import Link from "next/link";
import { Eye, Package, Plus, ShoppingBag, Star, Truck } from "lucide-react";
import ActionTags from "@/components/dashboard/ActionTags";
import BarList from "@/components/dashboard/BarList";
import { ErrorMessage } from "@/components/dashboard/Messages";
import MoneyPanel from "@/components/dashboard/MoneyPanel";
import MonthChart from "@/components/dashboard/MonthChart";
import Panel from "@/components/dashboard/Panel";
import RecentOrders from "@/components/dashboard/RecentOrders";
import StatCard from "@/components/dashboard/StatCard";
import StatusScreen from "@/components/dashboard/StatusScreen";
import Thumb from "@/components/dashboard/Thumb";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/hooks/useApi";
import { formatMoney } from "@/lib/format";
import type { SellerStats } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function Overview() {
  const { data, error, reload } = useApi<SellerStats>("/stats/seller");

  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  if (!data) return <OverviewSkeleton />;

  const { totals, listingStatuses, waiting, rating } = data;

  // A new shop has no numbers yet, so show how to start instead.
  if (totals.listings === 0 && totals.orders === 0) return <FirstListing />;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <MoneyPanel
            title="Total sales"
            total={totals.revenue}
            monthly={data.monthly.map(({ month, revenue }) => ({
              month,
              amount: revenue,
            }))}
          />
        </div>
        <div className="grid grid-cols-2 gap-4 xl:col-span-2">
          <StatCard
            icon={Package}
            name="Listings"
            value={totals.listings}
            detail={`${listingStatuses.active ?? 0} active, ${listingStatuses.pending ?? 0} pending, ${listingStatuses.sold ?? 0} sold`}
          />
          <StatCard
            icon={ShoppingBag}
            name="Orders"
            value={totals.orders}
            detail="Received from buyers"
          />
          <StatCard
            icon={Truck}
            name="To ship"
            value={waiting.toShip}
            detail="Paid, not sent yet"
          />
          <StatCard
            icon={Star}
            name="Reviews"
            value={rating.count}
            detail={
              rating.count > 0
                ? `${rating.average.toFixed(1)} of 5 stars`
                : "No reviews yet"
            }
          />
        </div>
      </div>

      <ActionTags
        title="Waiting for you"
        tags={[
          {
            name: "Orders to ship",
            count: waiting.toShip,
            href: "/dashboard/seller/sales?view=confirmed",
          },
          {
            name: "Refund requests",
            count: waiting.refunds,
            href: "/dashboard/seller/sales?view=refund",
          },
          {
            name: "Rejected listings",
            count: waiting.rejected,
            href: "/dashboard/seller/listings?status=rejected",
          },
        ]}
      />

      <div className="grid gap-4 xl:grid-cols-3">
        <Panel title="Orders by month" className="xl:col-span-2">
          <MonthChart
            name="Orders"
            months={data.monthly.map(({ month, orders }) => ({
              month,
              count: orders,
            }))}
          />
        </Panel>
        <Panel title="Listings by status">
          <BarList
            emptyText="No listings yet."
            items={[
              { name: "Active", count: listingStatuses.active ?? 0 },
              { name: "Pending", count: listingStatuses.pending ?? 0 },
              { name: "Sold", count: listingStatuses.sold ?? 0 },
              { name: "Rejected", count: listingStatuses.rejected ?? 0 },
            ]}
          />
        </Panel>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Panel title="Recent orders" className="xl:col-span-2">
          <RecentOrders
            orders={data.recentOrders}
            emptyText="No orders yet. They show up here when someone buys."
            getHref={() => "/dashboard/seller/sales"}
          />
        </Panel>
        <Panel title="Most viewed">
          {data.popularListings.length === 0 && (
            <p className="mt-4 text-muted-foreground">
              No active listings right now.
            </p>
          )}
          <ul className="mt-2 divide-y">
            {data.popularListings.map((listing) => (
              <li key={listing._id} className="flex items-center gap-3 py-3">
                <Thumb src={listing.images[0]} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{listing.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatMoney(listing.price)}
                  </p>
                </div>
                <span className="flex items-center gap-1.5 tabular-nums">
                  <Eye aria-label="Views" className="size-4 text-primary" />
                  {listing.views}
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}

function FirstListing() {
  return (
    <StatusScreen
      tag="Your price"
      title="Put your first item up for sale"
      text="Add a few photos, write what it is and choose a price. An admin checks it, and then buyers can find it."
    >
      <Link
        href="/dashboard/seller/listings/create"
        className={cn(
          buttonVariants(),
          "h-12 gap-2 bg-marigold px-6 text-base text-marigold-foreground hover:bg-marigold/85"
        )}
      >
        <Plus />
        Add a listing
      </Link>
    </StatusScreen>
  );
}

function OverviewSkeleton() {
  return (
    <div aria-label="Loading" className="space-y-6">
      <div className="grid gap-4 xl:grid-cols-5">
        <Skeleton className="h-88 xl:col-span-3" />
        <div className="grid grid-cols-2 gap-4 xl:col-span-2">
          {[1, 2, 3, 4].map((card) => (
            <Skeleton key={card} className="h-38" />
          ))}
        </div>
      </div>
      <Skeleton className="h-28" />
      <Skeleton className="h-80" />
    </div>
  );
}
