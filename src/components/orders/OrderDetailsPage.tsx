"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, Download, Mail, MapPin, Phone } from "lucide-react";
import DetailList from "@/components/dashboard/DetailList";
import { ErrorMessage } from "@/components/dashboard/Messages";
import Panel from "@/components/dashboard/Panel";
import PersonCell from "@/components/dashboard/PersonCell";
import StatusTag from "@/components/dashboard/StatusTag";
import Thumb from "@/components/dashboard/Thumb";
import Stars from "@/components/shared/Stars";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/hooks/useApi";
import { getConditionName } from "@/lib/conditions";
import { formatDate, formatMoney, shortId } from "@/lib/format";
import type { OrderDetails } from "@/lib/types";
import { cn } from "@/lib/utils";
import ContactLink from "./ContactLink";
import OrderJourney from "./OrderJourney";
import Receipt, { printReceipt } from "./Receipt";
import {
  canCancel,
  canPay,
  canReceive,
  canRefund,
  canReview,
  useOrderActions,
} from "./useOrderActions";

const buttonClass = "h-12 w-full gap-2 text-base";

type OrderDetailsPageProps = { id: string; basePath: string };

export default function OrderDetailsPage({ id, basePath }: OrderDetailsPageProps) {
  const { data: order, error, reload } = useApi<OrderDetails>(`/orders/mine/${id}`);
  const actions = useOrderActions(reload);

  return (
    <div className="space-y-4">
      <Link
        href={basePath}
        className="inline-flex items-center gap-2 py-1 font-medium text-primary underline-offset-4 hover:underline"
      >
        <ArrowLeft className="size-4" />
        All orders
      </Link>

      {error && (
        <div className="rounded-xl border bg-card">
          <ErrorMessage message={error} onRetry={reload} />
        </div>
      )}
      {!order && !error && <DetailsSkeleton />}
      {order && !error && <Details order={order} actions={actions} />}
      {actions.dialogs}
    </div>
  );
}

type DetailsProps = {
  order: OrderDetails;
  actions: ReturnType<typeof useOrderActions>;
};

function Details({ order, actions }: DetailsProps) {
  const { listing, seller, payment, review } = order;
  const wasPaid = ["paid", "refunded"].includes(order.paymentStatus);

  return (
    <div className="grid items-start gap-4 xl:grid-cols-3">
      <div className="min-w-0 space-y-4 xl:col-span-2">
        <Panel
          title={`Order ${shortId(order._id)}`}
          action={<StatusTag status={order.status} />}
        >
          <div className="mt-6">
            {/* "key" lets the parcel travel again when the status changes */}
            <OrderJourney key={order.status} order={order} />
          </div>
        </Panel>

        <Panel title="What you bought">
          <div className="mt-4 flex gap-4 max-sm:flex-col sm:gap-5">
            <Thumb
              src={listing?.images[0]}
              className="h-48 w-full rounded-xl sm:size-40"
            />
            <div className="min-w-0">
              <h3 className="font-heading text-xl font-bold">
                {listing?.title ?? "Removed listing"}
              </h3>
              <p className="mt-1 font-heading text-2xl font-bold text-primary">
                {formatMoney(order.amount)}
              </p>
              {listing && (
                <>
                  <p className="mt-2 text-muted-foreground">
                    {getConditionName(listing.condition)}, from {listing.location}
                  </p>
                  <p className="mt-2 line-clamp-3">{listing.description}</p>
                </>
              )}
            </div>
          </div>
        </Panel>

        {review && (
          <Panel title="Your review">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3"
            >
              <Stars rating={review.rating} className="size-5" />
              <p className="mt-2 text-lg">{review.comment}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {formatDate(review.createdAt)}
              </p>
            </motion.div>
          </Panel>
        )}
      </div>

      <div className="grid gap-4 md:max-xl:grid-cols-2">
        <Panel title="What next?">
          <NextStep order={order} />
          <div className="mt-4 space-y-2.5">
            {canPay(order) && (
              <Link
                href={`/checkout/${order.listingId}`}
                className={cn(buttonVariants(), buttonClass)}
              >
                Pay now
              </Link>
            )}
            {canReceive(order) && (
              <Button onClick={() => actions.receive(order)} className={buttonClass}>
                Mark as delivered
              </Button>
            )}
            {canReview(order) && (
              <Button onClick={() => actions.review(order)} className={buttonClass}>
                Leave a review
              </Button>
            )}
            {wasPaid && (
              <Button
                variant="outline"
                onClick={() => printReceipt(order._id)}
                className={buttonClass}
              >
                <Download />
                Download receipt
              </Button>
            )}
            {canRefund(order) && (
              <Button
                variant="ghost"
                onClick={() => actions.refund(order)}
                className={buttonClass}
              >
                Ask for a refund
              </Button>
            )}
            {canCancel(order) && (
              <Button
                variant="destructive"
                onClick={() => actions.cancel(order)}
                className={buttonClass}
              >
                Cancel order
              </Button>
            )}
          </div>
        </Panel>

        <Panel title="Seller">
          <div className="mt-4 space-y-3">
            <PersonCell
              name={seller?.name}
              detail={seller?.businessName}
              image={seller?.profileImage}
            />
            {seller?.phone && (
              <ContactLink icon={Phone} href={`tel:${seller.phone}`}>
                {seller.phone}
              </ContactLink>
            )}
            {seller?.email && (
              <ContactLink icon={Mail} href={`mailto:${seller.email}`}>
                {seller.email}
              </ContactLink>
            )}
          </div>
        </Panel>

        <Panel title="Payment and delivery" className="md:max-xl:col-span-2">
          <div className="mt-4">
            <DetailList
              items={[
                {
                  name: "Payment",
                  value: <StatusTag status={order.paymentStatus} />,
                },
                {
                  name: "Refund",
                  value: order.refundStatus && (
                    <StatusTag status={order.refundStatus} />
                  ),
                },
                { name: "Amount", value: formatMoney(order.amount) },
                { name: "Method", value: payment?.method },
                { name: "Transaction", value: payment?.transactionId },
              ]}
            />
            {order.shippingAddress && (
              <p className="mt-4 flex gap-2.5">
                <MapPin className="mt-1 size-4 shrink-0 text-primary" />
                <span className="min-w-0 wrap-anywhere">
                  {order.shippingName && (
                    <span className="block font-medium">
                      {order.shippingName}, {order.shippingPhone}
                    </span>
                  )}
                  {order.shippingAddress}
                </span>
              </p>
            )}
          </div>
        </Panel>
      </div>

      {wasPaid && <Receipt order={order} />}
    </div>
  );
}

// One sentence about what happens now
function NextStep({ order }: { order: OrderDetails }) {
  let text = "";

  if (order.status === "cancelled" && order.paymentStatus === "paid") {
    text = "The item was gone before your payment arrived. You get your money back.";
  } else if (order.refundStatus === "requested") {
    text = "You asked for a refund. An admin will decide about it soon.";
  } else if (order.status === "pending") {
    text = "This order is not paid yet.";
  } else if (order.status === "confirmed") {
    text = "The seller is packing your item.";
  } else if (order.status === "shipped") {
    text = "Your item is on its way. Tell us when you have it.";
  } else if (order.status === "delivered") {
    text = order.review
      ? "All done. Thank you for your review."
      : "Your item arrived. How was it?";
  } else {
    text = "Nothing more to do here.";
  }

  return <p className="mt-2 text-muted-foreground">{text}</p>;
}

function DetailsSkeleton() {
  return (
    <div aria-label="Loading" className="grid gap-4 xl:grid-cols-3">
      <div className="space-y-4 xl:col-span-2">
        <Skeleton className="h-48" />
        <Skeleton className="h-60" />
      </div>
      <div className="space-y-4">
        <Skeleton className="h-52" />
        <Skeleton className="h-40" />
      </div>
    </div>
  );
}
