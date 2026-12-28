"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import type { ListingDetails } from "@/lib/types";
import { cn } from "@/lib/utils";

type BuyButtonProps = { listing: ListingDetails; className?: string };

// "Buy now", or the reason why this person can't buy it.
// Our server checks the same rules again.
export default function BuyButton({ listing, className }: BuyButtonProps) {
  const { data: session } = authClient.useSession();

  const noteClass = cn(
    "grid h-13 place-items-center rounded-lg bg-muted px-4 text-center font-medium",
    className
  );

  if (listing.status === "sold") return <p className={noteClass}>Already sold</p>;
  if (session?.user.role === "admin") {
    return <p className={noteClass}>Admins can&apos;t buy</p>;
  }
  if (session?.user.id === listing.seller._id) {
    return (
      <Link
        href="/dashboard/seller/listings"
        className={cn(
          buttonVariants({ variant: "outline" }),
          "h-13 bg-card text-lg",
          className
        )}
      >
        Your listing
      </Link>
    );
  }

  return (
    <Link
      href={`/checkout/${listing._id}`}
      className={cn(buttonVariants(), "group h-13 gap-2.5 text-lg", className)}
    >
      <ShoppingBag className="size-5 transition-transform group-hover:-rotate-12" />
      Buy now
    </Link>
  );
}
