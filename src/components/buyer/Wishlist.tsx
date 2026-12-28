"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { HeartOff } from "lucide-react";
import { toast } from "sonner";
import { EmptyMessage, ErrorMessage } from "@/components/dashboard/Messages";
import ListingCard from "@/components/listings/ListingCard";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";
import type { SavedListing } from "@/lib/types";
import { cn } from "@/lib/utils";

const gridClass = "grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4";

export default function Wishlist() {
  const { data, error, reload } = useApi<SavedListing[]>("/users/me/wishlist");
  const [removedIds, setRemovedIds] = useState<string[]>([]);

  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  if (!data) return <WishlistSkeleton />;

  const listings = data.filter((listing) => !removedIds.includes(listing._id));

  // The card leaves at once. It comes back if the server says no.
  const remove = (listing: SavedListing) => {
    setRemovedIds((old) => [...old, listing._id]);

    api(`/users/me/wishlist/${listing._id}`, { method: "DELETE" })
      .then(() => toast.success(`"${listing.title}" was removed`))
      .catch((error) => {
        setRemovedIds((old) => old.filter((id) => id !== listing._id));
        toast.error(error.message);
      });
  };

  if (listings.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-xl border bg-card pb-12">
        <EmptyMessage
          title="Nothing saved yet"
          text="Save things you like, so you find them again quickly."
        />
        <Link
          href="/listings"
          className={cn(buttonVariants(), "-mt-6 h-12 px-6 text-base")}
        >
          Browse listings
        </Link>
      </div>
    );
  }

  return (
    <ul className={gridClass}>
      <AnimatePresence mode="popLayout">
        {listings.map((listing, index) => (
          <motion.li
            key={listing._id}
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, delay: index * 0.04 }}
            className="relative"
          >
            <ListingCard listing={listing} />
            <button
              type="button"
              onClick={() => remove(listing)}
              aria-label={`Remove ${listing.title} from your wishlist`}
              className="absolute top-3 right-3 grid size-10 cursor-pointer place-items-center rounded-full bg-card text-destructive outline-ring transition-transform hover:scale-110 focus-visible:outline-2"
            >
              <HeartOff className="size-5" />
            </button>
            {listing.status === "sold" && (
              <p className="pointer-events-none absolute inset-x-0 top-20 bg-brand py-2 text-center font-heading text-lg font-bold text-brand-foreground">
                Sold to someone else
              </p>
            )}
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

function WishlistSkeleton() {
  return (
    <div aria-label="Loading" className={gridClass}>
      {[1, 2, 3, 4].map((card) => (
        <Skeleton key={card} className="h-110" />
      ))}
    </div>
  );
}
