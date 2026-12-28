"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Check, RotateCw, Undo2, X } from "lucide-react";
import { ErrorMessage } from "@/components/dashboard/Messages";
import Thumb from "@/components/dashboard/Thumb";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/hooks/useApi";
import { formatMoney, shortId } from "@/lib/format";
import type { OrderDetails } from "@/lib/types";
import { cn } from "@/lib/utils";
import CheckoutSteps from "./CheckoutSteps";

const buttonClass = "h-12 px-6 text-base";

type PaymentResultProps = { orderId: string; ordersHref: string };

// The address of this page proves nothing, because anyone can type it.
// So we ask our server what really happened with the order.
export default function PaymentResult({ orderId, ordersHref }: PaymentResultProps) {
  const { data: order, error, isLoading, reload } = useApi<OrderDetails>(
    `/orders/mine/${encodeURIComponent(orderId)}`
  );

  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  if (!order) return <Skeleton aria-label="Loading" className="h-120" />;

  const orderHref = `${ordersHref}/${order._id}`;
  const isPaid = order.paymentStatus === "paid" && order.status !== "cancelled";
  const isWaiting = order.status === "pending";

  let content = {
    icon: Undo2,
    color: "bg-marigold text-marigold-foreground",
    title: "Someone was faster",
    text: "The item was gone before your payment arrived. An admin will send your money back. You can follow it in your orders.",
  };
  if (isPaid) {
    content = {
      icon: Check,
      color: "bg-success text-success-foreground",
      title: "It's yours!",
      text: "Your payment arrived, and the seller knows about it. Next, they pack your item and send it.",
    };
  } else if (isWaiting) {
    content = {
      icon: X,
      color: "bg-destructive/15 text-destructive",
      title: "This is not paid yet",
      text: "The payment was stopped, or it did not work. If money did leave your account, wait a minute and check again.",
    };
  } else if (order.paymentStatus !== "paid") {
    content = {
      icon: X,
      color: "bg-muted text-foreground",
      title: order.status === "refunded" ? "You got your money back" : "This order was cancelled",
      text: "There is nothing more to pay for this order.",
    };
  }

  return (
    <div className="rounded-xl border bg-card px-5 py-10 text-center sm:px-10">
      <CheckoutSteps place={isPaid ? 2 : 1} />

      <motion.span
        key={content.title} // a new result plays the animation again
        initial={{ scale: 0, rotate: -40 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 11, delay: 0.3 }}
        className={cn(
          "mx-auto mt-10 grid size-24 place-items-center rounded-full",
          content.color
        )}
      >
        <content.icon className="size-12" strokeWidth={2.5} />
      </motion.span>
      <h1 className="mt-6 font-heading text-4xl font-bold text-balance">
        {content.title}
      </h1>
      <p className="mx-auto mt-3 max-w-lg text-lg text-muted-foreground">
        {content.text}
      </p>

      <div className="mx-auto mt-8 flex max-w-md items-center gap-4 rounded-xl bg-muted p-4 text-left">
        <Thumb src={order.listing?.images[0]} className="size-16 bg-card" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">
            {order.listing?.title ?? "Removed listing"}
          </p>
          <p className="text-sm text-muted-foreground">
            Order {shortId(order._id)}
          </p>
        </div>
        <p className="font-heading text-xl font-bold">{formatMoney(order.amount)}</p>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {isWaiting ? (
          <>
            <Link
              href={`/checkout/${order.listingId}`}
              className={cn(buttonVariants(), buttonClass)}
            >
              Try to pay again
            </Link>
            <Button
              variant="outline"
              onClick={reload}
              disabled={isLoading}
              className={cn(buttonClass, "gap-2")}
            >
              <RotateCw className={cn(isLoading && "animate-spin")} />
              Check again
            </Button>
          </>
        ) : (
          <>
            <Link href={orderHref} className={cn(buttonVariants(), buttonClass)}>
              Follow your order
            </Link>
            <Link
              href="/listings"
              className={cn(buttonVariants({ variant: "outline" }), buttonClass)}
            >
              Keep browsing
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
