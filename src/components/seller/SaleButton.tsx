import { Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { useAction } from "@/hooks/useAction";
import type { Sale } from "@/lib/types";
import { cn } from "@/lib/utils";

type SaleButtonProps = {
  sale: Sale;
  action: ReturnType<typeof useAction>;
  className?: string;
};

// The next step of a sale: ship it, or say that it arrived.
// Shows nothing when there is no next step.
export default function SaleButton({ sale, action, className }: SaleButtonProps) {
  // Wait for the admin when the buyer asked for the money back.
  if (sale.paymentStatus !== "paid" || sale.refundStatus === "requested") {
    return null;
  }

  const title = sale.listing?.title ?? "this item";

  if (sale.status === "confirmed") {
    return (
      <Button
        onClick={() =>
          action.ask({
            title: "Did you send it?",
            text: `The buyer gets a message that ${title} is on its way.`,
            button: "Yes, it is sent",
            isSafe: true,
            path: `/orders/sales/${sale._id}/status`,
            method: "PATCH",
            body: { status: "shipped" },
            success: "Marked as shipped",
          })
        }
        className={cn("h-10 gap-2 px-3.5 text-base", className)}
      >
        <Truck />
        Mark as shipped
      </Button>
    );
  }

  if (sale.status === "shipped") {
    return (
      <Button
        onClick={() =>
          action.ask({
            title: "Did it arrive?",
            text: "Only say yes when you know that the buyer has it. They can also do this step.",
            button: "Yes, it arrived",
            isSafe: true,
            path: `/orders/sales/${sale._id}/status`,
            method: "PATCH",
            body: { status: "delivered" },
            success: "Marked as delivered",
          })
        }
        className={cn("h-10 px-3.5 text-base", className)}
      >
        Mark as delivered
      </Button>
    );
  }

  return null;
}
