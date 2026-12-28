import Link from "next/link";
import BecomeSeller from "@/components/buyer/BecomeSeller";
import StatusScreen from "@/components/dashboard/StatusScreen";
import { buttonVariants } from "@/components/ui/button";
import type { SellerStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

type AccountStatusProps = { status?: SellerStatus | null };

// What a seller sees instead of the selling pages, until an admin says yes.
export default function AccountStatus({ status }: AccountStatusProps) {
  // A new seller sends the same application as a buyer who wants to sell.
  if (status !== "suspended") {
    return <BecomeSeller isRejected={status === "rejected"} />;
  }

  return (
    <StatusScreen
      tag="Paused"
      title="Your shop is paused"
      text="An admin paused your seller account, so you can't sell right now. Your purchases still work."
    >
      <Link
        href="/dashboard/seller/purchases"
        className={cn(
          buttonVariants(),
          "h-12 bg-marigold px-6 text-base text-marigold-foreground hover:bg-marigold/85"
        )}
      >
        See my purchases
      </Link>
    </StatusScreen>
  );
}
