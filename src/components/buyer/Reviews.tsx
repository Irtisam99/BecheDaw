"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { EmptyMessage, ErrorMessage } from "@/components/dashboard/Messages";
import Panel from "@/components/dashboard/Panel";
import Thumb from "@/components/dashboard/Thumb";
import { useOrderActions } from "@/components/orders/useOrderActions";
import Stars from "@/components/shared/Stars";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useList } from "@/hooks/useList";
import { formatDate } from "@/lib/format";
import type { Order, Review } from "@/lib/types";

export default function Reviews() {
  const reviews = useList<Review>("/reviews/mine");
  const waiting = useList<Order>("/orders/mine", { toReview: "true" });
  const actions = useOrderActions(() => {
    reviews.reload();
    waiting.reload();
  });

  if (reviews.error) {
    return <ErrorMessage message={reviews.error} onRetry={reviews.reload} />;
  }
  if (!reviews.data) return <Skeleton aria-label="Loading" className="h-80" />;

  const { items, page, pages } = reviews.data;
  const waitingOrders = waiting.data?.items ?? [];

  return (
    <div className="space-y-6">
      {waitingOrders.length > 0 && (
        <Panel title="Waiting for your review">
          <ul className="mt-2 divide-y">
            {waitingOrders.map((order) => (
              <li key={order._id} className="flex items-center gap-3 py-3">
                <Thumb src={order.listing?.images?.[0]} />
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/dashboard/user/orders/${order._id}`}
                    className="block truncate font-semibold underline-offset-4 hover:text-primary hover:underline"
                  >
                    {order.listing?.title ?? "Removed listing"}
                  </Link>
                  <p className="truncate text-sm text-muted-foreground">
                    From {order.seller?.name ?? "a deleted account"}
                  </p>
                </div>
                <Button
                  onClick={() => actions.review(order)}
                  className="h-10 px-3.5 text-base"
                >
                  Review
                </Button>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      {items.length === 0 ? (
        <div className="rounded-xl border bg-card">
          <EmptyMessage
            title="No reviews yet"
            text="After an order arrives, you can say how it was."
          />
        </div>
      ) : (
        <ul className="grid gap-4 lg:grid-cols-2">
          {items.map((review, index) => (
            <motion.li
              key={review._id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex flex-col rounded-xl border bg-card p-5"
            >
              <div className="flex items-center justify-between gap-4">
                <Stars rating={review.rating} className="size-5" />
                <span className="text-sm text-muted-foreground">
                  {formatDate(review.createdAt)}
                </span>
              </div>
              <p className="mt-3 mb-5 text-lg">{review.comment}</p>
              <div className="mt-auto flex items-center gap-3 border-t pt-4">
                <Thumb src={review.listing?.images?.[0]} />
                <div className="min-w-0">
                  <p className="truncate font-semibold">
                    {review.listing?.title ?? "Removed listing"}
                  </p>
                  <p className="truncate text-sm text-muted-foreground">
                    Sold by {review.seller?.name ?? "a deleted account"}
                  </p>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      )}

      {pages > 1 && (
        <div className="flex items-center justify-center gap-4">
          <Button
            variant="outline"
            aria-label="Previous page"
            disabled={page <= 1 || reviews.isLoading}
            onClick={() => reviews.changePage(page - 1)}
            className="size-10"
          >
            <ChevronLeft className="size-5" />
          </Button>
          <span>
            Page {page} of {pages}
          </span>
          <Button
            variant="outline"
            aria-label="Next page"
            disabled={page >= pages || reviews.isLoading}
            onClick={() => reviews.changePage(page + 1)}
            className="size-10"
          >
            <ChevronRight className="size-5" />
          </Button>
        </div>
      )}
      {actions.dialogs}
    </div>
  );
}
