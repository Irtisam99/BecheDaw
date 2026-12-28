"use client";

import Link from "next/link";
import { ArrowRight, Heart, MessageSquareText, ShoppingBag } from "lucide-react";
import ActionTags from "@/components/dashboard/ActionTags";
import { ErrorMessage } from "@/components/dashboard/Messages";
import MoneyPanel from "@/components/dashboard/MoneyPanel";
import Panel from "@/components/dashboard/Panel";
import RecentOrders from "@/components/dashboard/RecentOrders";
import StatCard from "@/components/dashboard/StatCard";
import StatusScreen from "@/components/dashboard/StatusScreen";
import OrderJourney from "@/components/orders/OrderJourney";
import Stars from "@/components/shared/Stars";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/hooks/useApi";
import type { BuyerStats } from "@/lib/types";
import { cn } from "@/lib/utils";

const ordersPath = "/dashboard/user/orders";

export default function Overview() {
  const { data, error, reload } = useApi<BuyerStats>("/stats/buyer");

  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  if (!data) return <OverviewSkeleton />;

  const { totals, waiting } = data;

  // A new buyer has no numbers yet, so show where to start instead.
  if (totals.orders === 0 && totals.wishlist === 0) return <StartShopping />;

  // The newest order that is still on its way
  const openOrder = data.recentOrders.find((order) =>
    ["confirmed", "shipped"].includes(order.status)
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <MoneyPanel
            title="You spent"
            total={totals.spent}
            monthly={data.monthly.map(({ month, spent }) => ({
              month,
              amount: spent,
            }))}
          />
        </div>
        <div className="grid grid-cols-2 gap-4 xl:col-span-2">
          <div className="col-span-2 grid">
            <StatCard
              icon={ShoppingBag}
              name="Orders"
              value={totals.orders}
              detail="Since your first day"
            />
          </div>
          <StatCard
            icon={Heart}
            name="Wishlist"
            value={totals.wishlist}
            detail={<MoreLink href="/dashboard/user/wishlist">Open</MoreLink>}
          />
          <StatCard
            icon={MessageSquareText}
            name="Reviews"
            value={totals.reviews}
            detail={<MoreLink href="/dashboard/user/reviews">Read</MoreLink>}
          />
        </div>
      </div>

      {openOrder && (
        <Panel
          title={openOrder.listing?.title ?? "Your order"}
          action={
            <MoreLink href={`${ordersPath}/${openOrder._id}`}>Details</MoreLink>
          }
        >
          <div className="mt-6">
            <OrderJourney order={openOrder} />
          </div>
        </Panel>
      )}

      <ActionTags
        title="Your turn"
        tags={[
          {
            name: "Orders on the way",
            count: waiting.onTheWay,
            href: `${ordersPath}?view=shipped`,
          },
          {
            name: "Orders to review",
            count: waiting.toReview,
            href: `${ordersPath}?view=toReview`,
          },
        ]}
      />

      <div className="grid gap-4 xl:grid-cols-5">
        <Panel
          title="Recent orders"
          action={<MoreLink href={ordersPath}>All orders</MoreLink>}
          className="xl:col-span-3"
        >
          <RecentOrders
            orders={data.recentOrders}
            emptyText="You have not ordered anything yet."
            getHref={(order) => `${ordersPath}/${order._id}`}
          />
        </Panel>
        <Panel title="Recent reviews" className="xl:col-span-2">
          {data.recentReviews.length === 0 && (
            <p className="mt-4 text-muted-foreground">
              You can review an order after it arrives.
            </p>
          )}
          <ul className="mt-2 divide-y">
            {data.recentReviews.map((review) => (
              <li key={review._id} className="py-3">
                <div className="flex items-center justify-between gap-4">
                  <p className="truncate font-semibold">
                    {review.listing?.title ?? "Removed listing"}
                  </p>
                  <Stars rating={review.rating} />
                </div>
                <p className="mt-1 line-clamp-2 text-muted-foreground">
                  {review.comment}
                </p>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}

type MoreLinkProps = { href: string; children: React.ReactNode };

function MoreLink({ href, children }: MoreLinkProps) {
  return (
    <Link
      href={href}
      className="group inline-flex shrink-0 items-center gap-1.5 text-base font-medium text-primary underline-offset-4 hover:underline"
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

function StartShopping() {
  return (
    <StatusScreen
      tag="Welcome"
      title="Find your first good deal"
      text="Save things you like, order them, and follow the parcel here until it is at your door."
    >
      <Link
        href="/listings"
        className={cn(
          buttonVariants(),
          "h-12 bg-marigold px-6 text-base text-marigold-foreground hover:bg-marigold/85"
        )}
      >
        Browse listings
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
          <Skeleton className="col-span-2 h-38" />
          <Skeleton className="h-38" />
          <Skeleton className="h-38" />
        </div>
      </div>
      <Skeleton className="h-48" />
      <Skeleton className="h-28" />
    </div>
  );
}
