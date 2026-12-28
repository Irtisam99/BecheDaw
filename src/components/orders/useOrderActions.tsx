import { useState } from "react";
import { useAction } from "@/hooks/useAction";
import type { OrderDetails } from "@/lib/types";
import RefundDialog from "./RefundDialog";
import ReviewDialog from "./ReviewDialog";

type AnyOrder = Pick<OrderDetails, "_id" | "status" | "paymentStatus"> & {
  listing?: { title: string };
  review?: unknown;
  refundStatus?: string;
};

// What a buyer can do with an order right now.
// Our server checks the same rules again.
export const canReceive = (order: AnyOrder) => order.status === "shipped";
export const canReview = (order: AnyOrder) =>
  order.status === "delivered" && !order.review;
export const canCancel = (order: AnyOrder) =>
  order.status === "pending" && ["unpaid", "failed"].includes(order.paymentStatus);
// Paying is possible for as long as cancelling is.
export const canPay = canCancel;
export const canRefund = (order: AnyOrder) =>
  order.paymentStatus === "paid" && !order.refundStatus;

// The orders table and the details page have the same buttons, so their
// work is here. Put "dialogs" somewhere in the page.
export function useOrderActions(onDone: () => void) {
  const { ask, dialog } = useAction(onDone);
  const [order, setOrder] = useState<AnyOrder>();
  const [open, setOpen] = useState<"review" | "refund">();
  const [formNumber, setFormNumber] = useState(0); // a new number = an empty form

  const openForm = (name: "review" | "refund", newOrder: AnyOrder) => {
    setOrder(newOrder);
    setFormNumber(formNumber + 1);
    setOpen(name);
  };

  const receive = ({ _id, listing }: AnyOrder) =>
    ask({
      title: "Did it arrive?",
      text: `Only say yes when you have ${listing?.title ?? "the item"} in your hands.`,
      button: "Yes, I have it",
      isSafe: true,
      path: `/orders/mine/${_id}/received`,
      method: "PATCH",
      success: "Marked as delivered. You can write a review now.",
    });

  const cancel = ({ _id }: AnyOrder) =>
    ask({
      title: "Cancel this order?",
      text: "You have not paid yet, so nothing is charged.",
      button: "Cancel order",
      path: `/orders/mine/${_id}/cancel`,
      method: "PATCH",
      success: "Your order was cancelled",
    });

  const dialogs = (
    <>
      {dialog}
      <ReviewDialog
        key={`review ${formNumber}`}
        order={order}
        isOpen={open === "review"}
        onClose={() => setOpen(undefined)}
        onSaved={onDone}
      />
      <RefundDialog
        key={`refund ${formNumber}`}
        order={order}
        isOpen={open === "refund"}
        onClose={() => setOpen(undefined)}
        onSaved={onDone}
      />
    </>
  );

  return {
    receive,
    cancel,
    review: (newOrder: AnyOrder) => openForm("review", newOrder),
    refund: (newOrder: AnyOrder) => openForm("refund", newOrder),
    dialogs,
  };
}
