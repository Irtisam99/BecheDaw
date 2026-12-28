import Link from "next/link";
import StatusScreen from "@/components/dashboard/StatusScreen";
import { buttonVariants } from "@/components/ui/button";
import type { SellerStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const screens = {
  pending: {
    tag: "Waiting",
    title: "We are checking your shop",
    text: "An admin looks at every new seller. Fill in your profile now, so they know who you are. After the approval you can add listings here.",
  },
  rejected: {
    tag: "Not approved",
    title: "Your shop was not approved",
    text: "You can't sell right now. You can still buy, and your purchases are in the menu.",
  },
  suspended: {
    tag: "Paused",
    title: "Your shop is paused",
    text: "An admin paused your seller account, so you can't sell right now. Your purchases still work.",
  },
};

type AccountStatusProps = { status?: SellerStatus | null };

// What a seller sees instead of the selling pages, until an admin says yes
export default function AccountStatus({ status }: AccountStatusProps) {
  const screen =
    status === "rejected" || status === "suspended"
      ? screens[status]
      : screens.pending;

  return (
    <StatusScreen {...screen}>
      <Link
        href="/dashboard/seller/profile"
        className={cn(
          buttonVariants(),
          "h-12 bg-marigold px-6 text-base text-marigold-foreground hover:bg-marigold/85"
        )}
      >
        Open your profile
      </Link>
    </StatusScreen>
  );
}
