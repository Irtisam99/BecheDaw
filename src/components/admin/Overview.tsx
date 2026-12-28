"use client";

import { Package, ShoppingBag, Store, Users } from "lucide-react";
import ActionTags from "@/components/dashboard/ActionTags";
import BarList from "@/components/dashboard/BarList";
import { ErrorMessage } from "@/components/dashboard/Messages";
import MoneyPanel from "@/components/dashboard/MoneyPanel";
import MonthChart from "@/components/dashboard/MonthChart";
import Panel from "@/components/dashboard/Panel";
import PersonCell from "@/components/dashboard/PersonCell";
import StatCard from "@/components/dashboard/StatCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/hooks/useApi";
import { formatMoney } from "@/lib/format";
import type { AdminStats } from "@/lib/types";
import ActivityChart from "./ActivityChart";

export default function Overview() {
  const { data, error, reload } = useApi<AdminStats>("/stats/admin");

  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  if (!data) return <OverviewSkeleton />;

  const { totals, sellerStatuses, listingStatuses, applicationStatuses } = data;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <MoneyPanel
            title="Total revenue"
            total={totals.revenue}
            monthly={data.monthly.map(({ month, revenue }) => ({
              month,
              amount: revenue,
            }))}
          />
        </div>
        <div className="grid grid-cols-2 gap-4 xl:col-span-2">
          <StatCard
            icon={Users}
            name="Users"
            value={totals.users}
            detail="Buyer accounts"
          />
          <StatCard
            icon={Store}
            name="Sellers"
            value={totals.sellers}
            detail={`${sellerStatuses.approved ?? 0} approved, ${sellerStatuses.pending ?? 0} pending`}
          />
          <StatCard
            icon={Package}
            name="Listings"
            value={totals.listings}
            detail={`${listingStatuses.active ?? 0} active, ${listingStatuses.sold ?? 0} sold`}
          />
          <StatCard
            icon={ShoppingBag}
            name="Orders"
            value={totals.orders}
            detail="Since the first day"
          />
        </div>
      </div>

      <ActionTags
        title="Waiting for you"
        tags={[
          {
            name: "Listings to review",
            count: data.waiting.listings,
            href: "/dashboard/admin/listings?status=pending",
          },
          {
            name: "Seller applications",
            count: data.waiting.applications,
            href: "/dashboard/admin/sellers?view=applications",
          },
          {
            name: "New sellers",
            count: data.waiting.sellers,
            href: "/dashboard/admin/sellers?status=pending",
          },
          {
            name: "Refund requests",
            count: data.waiting.refunds,
            href: "/dashboard/admin/orders?refund=requested",
          },
        ]}
      />

      <div className="grid gap-4 xl:grid-cols-3">
        <Panel title="Listings and orders by month" className="xl:col-span-2">
          <ActivityChart monthly={data.monthly} />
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

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        <Panel title="Best sellers">
          {data.topSellers.length === 0 && (
            <p className="mt-4 text-muted-foreground">No paid orders yet.</p>
          )}
          <ul className="mt-2 divide-y">
            {data.topSellers.map((seller) => (
              <li
                key={seller._id}
                className="flex items-center justify-between gap-4 py-3"
              >
                <PersonCell
                  name={seller.name}
                  image={seller.profileImage}
                  detail={`${seller.orders} orders, ${seller.listings} listings`}
                />
                <span className="font-semibold tabular-nums">
                  {formatMoney(seller.revenue)}
                </span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Popular categories">
          <BarList
            emptyText="No listings yet."
            items={data.popularCategories.map((category) => ({
              name: category.name ?? "Deleted category",
              count: category.count,
            }))}
          />
        </Panel>
        <Panel title="Seller applications">
          <BarList
            emptyText="No applications yet."
            items={[
              { name: "Pending", count: applicationStatuses.pending ?? 0 },
              { name: "Approved", count: applicationStatuses.approved ?? 0 },
              { name: "Rejected", count: applicationStatuses.rejected ?? 0 },
            ]}
          />
          <h3 className="mt-6 font-medium">Sellers approved by month</h3>
          <MonthChart
            name="Sellers approved"
            className="h-40"
            months={data.monthly.map(({ month, approvals }) => ({
              month,
              count: approvals,
            }))}
          />
        </Panel>
      </div>
    </div>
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
