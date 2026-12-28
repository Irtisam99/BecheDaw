"use client";

import DetailList from "@/components/dashboard/DetailList";
import StatusTag from "@/components/dashboard/StatusTag";
import Thumb from "@/components/dashboard/Thumb";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import type { useAction } from "@/hooks/useAction";
import { formatDate, formatMoney } from "@/lib/format";
import type { Order } from "@/lib/types";
import DecisionButtons from "./DecisionButtons";

type OrderSheetProps = {
  order?: Order;
  isOpen: boolean;
  onClose: () => void;
  action: ReturnType<typeof useAction>;
};

// A panel from the right with one order. Refund requests are decided here.
export default function OrderSheet({
  order,
  isOpen,
  onClose,
  action,
}: OrderSheetProps) {
  const isWaiting =
    order?.refundStatus === "requested" && order.paymentStatus === "paid";

  const decideRefund = (decision: "approved" | "rejected") => {
    if (!order) return;
    const isApproved = decision === "approved";

    action.ask({
      title: isApproved ? "Approve this refund?" : "Reject this refund?",
      text: isApproved
        ? `The order and its payment of ${formatMoney(order.amount)} will be marked as refunded.`
        : "The order stays as it is, and the buyer gets a message about it.",
      button: isApproved ? "Approve refund" : "Reject refund",
      path: `/orders/${order._id}/refund`,
      method: "PATCH",
      body: { decision },
      success: `Refund ${decision}`,
    });
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="w-full! overflow-y-auto p-6 text-base sm:max-w-lg!">
        <SheetTitle className="text-xl font-bold">Order details</SheetTitle>

        {order && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Thumb src={order.listing?.images?.[0]} className="size-16" />
              <div className="min-w-0">
                <p className="font-semibold">
                  {order.listing?.title ?? "Removed listing"}
                </p>
                <p className="font-heading text-2xl font-bold">
                  {formatMoney(order.amount)}
                </p>
              </div>
            </div>

            {isWaiting && (
              <section className="rounded-xl bg-muted p-4">
                <h3 className="font-heading text-lg font-bold">
                  The buyer asks for a refund
                </h3>
                <p className="mt-1 mb-4">
                  {order.refundReason ?? "No reason was given."}
                </p>
                <DecisionButtons
                  isBusy={action.isBusy}
                  onApprove={() => decideRefund("approved")}
                  onReject={() => decideRefund("rejected")}
                />
              </section>
            )}

            <DetailList
              items={[
                { name: "Order ID", value: order._id },
                { name: "Date", value: formatDate(order.createdAt) },
                { name: "Status", value: <StatusTag status={order.status} /> },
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
                { name: "Buyer", value: order.buyer?.name },
                { name: "Buyer email", value: order.buyer?.email },
                { name: "Seller", value: order.seller?.name },
                { name: "Seller email", value: order.seller?.email },
                { name: "Ship to", value: order.shippingAddress },
              ]}
            />
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
