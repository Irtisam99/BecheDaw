"use client";

import type { LucideIcon } from "lucide-react";
import { Package, ShoppingBag, Store, Users } from "lucide-react";
import CountUp from "@/components/dashboard/CountUp";
import { ErrorMessage } from "@/components/dashboard/Messages";
import PersonCell from "@/components/dashboard/PersonCell";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/hooks/useApi";
import { formatMoney } from "@/lib/format";
import type { AdminStats } from "@/lib/types";
import { cn } from "@/lib/utils";
import ActivityChart from "./ActivityChart";
import BarList from "./BarList";
import RevenuePanel from "./RevenuePanel";
import WaitingTags from "./WaitingTags";

export default function Overview() {
  const { data, error, reload } = useApi<AdminStats>("/stats/admin");

  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  if (!data) return <OverviewSkeleton />;

  const { totals, sellerStatuses, listingStatuses, applicationStatuses } = data;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <RevenuePanel total={totals.revenue} monthly={data.monthly} />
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

      <WaitingTags waiting={data.waiting} />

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
        </Panel>
      </div>
    </div>
  );
}

type StatCardProps = {
  icon: LucideIcon;
  name: string;
  value: number;
  detail: string;
};

function StatCard({ icon: Icon, name, value, detail }: StatCardProps) {
  return (
    <div className="flex flex-col rounded-xl border bg-card p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-muted-foreground">{name}</h2>
        <Icon className="size-5 text-primary" />
      </div>
      <p className="mt-2 font-heading text-4xl font-bold">
        <CountUp value={value} />
      </p>
      <p className="mt-auto pt-2 text-sm text-muted-foreground">{detail}</p>
    </div>
  );
}

type PanelProps = {
  title: string;
  className?: string;
  children: React.ReactNode;
};

function Panel({ title, className, children }: PanelProps) {
  return (
    <section className={cn("min-w-0 rounded-xl border bg-card p-5", className)}>
      <h2 className="font-heading text-xl font-bold">{title}</h2>
      {children}
    </section>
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
