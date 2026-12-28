"use client";

import { motion } from "motion/react";
import { Check, Package } from "lucide-react";
import { formatDate } from "@/lib/format";
import type { OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

type OrderJourneyProps = {
  order: {
    status: OrderStatus;
    paymentStatus?: string;
    createdAt: string;
    shippedAt?: string;
    deliveredAt?: string;
    payment?: { createdAt: string };
  };
};

// How far each status is on the road
const places: Partial<Record<OrderStatus, number>> = {
  pending: 0,
  confirmed: 1,
  shipped: 2,
  delivered: 3,
};

// The way of a parcel: four stops on a string, and the parcel travels along it.
export default function OrderJourney({ order }: OrderJourneyProps) {
  const place = places[order.status];

  if (place === undefined) {
    return (
      <p className="rounded-lg bg-muted px-4 py-3">
        {order.status === "refunded"
          ? "This order was refunded. The journey ends here."
          : order.paymentStatus === "paid"
            ? "This order was cancelled. The buyer gets the money back."
            : "This order was cancelled before it was paid."}
      </p>
    );
  }

  const stops = [
    { name: "Ordered", date: order.createdAt },
    { name: "Paid", date: order.payment?.createdAt },
    { name: "Shipped", date: order.shippedAt },
    { name: "Delivered", date: order.deliveredAt },
  ];

  return (
    <div className="relative">
      {/* The string goes from the middle of the first stop to the last one */}
      <div className="absolute top-5 right-[12.5%] left-[12.5%] h-0.5 bg-border">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: place / 3 }}
          transition={{ duration: 0.4 + place * 0.35, ease: "easeInOut" }}
          className="h-full origin-left bg-primary"
        />
      </div>

      <ol className="relative grid grid-cols-4">
        {stops.map((stop, index) => (
          <li
            key={stop.name}
            aria-current={index === place ? "step" : undefined}
            className="flex flex-col items-center text-center"
          >
            <span className="grid h-10 place-items-center">
              <motion.span
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.3 }}
                className={cn(
                  "grid size-7 place-items-center rounded-full",
                  index <= place
                    ? "bg-primary text-primary-foreground"
                    : "border-2 bg-card"
                )}
              >
                {index <= place && <Check className="size-4" />}
              </motion.span>
            </span>
            <span
              className={cn(
                "mt-1.5 font-medium max-sm:text-sm",
                index > place && "text-muted-foreground"
              )}
            >
              {stop.name}
            </span>
            {index <= place && stop.date && (
              <span className="text-sm text-muted-foreground max-sm:text-xs">
                {formatDate(stop.date)}
              </span>
            )}
          </li>
        ))}
      </ol>

      {/* The parcel. Each stop is a quarter of the width. */}
      <motion.span
        aria-hidden
        initial={{ left: "12.5%" }}
        animate={{ left: `${12.5 + place * 25}%` }}
        transition={{ duration: 0.4 + place * 0.35, ease: "easeInOut" }}
        className="absolute top-0 grid size-10 -translate-x-1/2 place-items-center rounded-full bg-marigold text-marigold-foreground shadow-md"
      >
        <Package className="size-5" />
      </motion.span>
    </div>
  );
}
