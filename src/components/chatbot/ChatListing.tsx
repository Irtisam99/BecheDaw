import Link from "next/link";
import { motion } from "motion/react";
import Photo from "@/components/shared/Photo";
import { getConditionName } from "@/lib/conditions";
import { formatMoney } from "@/lib/format";
import type { ListingCardData } from "@/lib/types";

type ChatListingProps = { listing: ListingCardData; onOpen: () => void };

// One item under an answer. A click opens the page of the item.
export default function ChatListing({ listing, onOpen }: ChatListingProps) {
  // On a phone the chat covers the page, so it has to close first.
  const handleClick = () => {
    if (window.innerWidth < 640) onOpen();
  };

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      <Link
        href={`/listings/${listing._id}`}
        onClick={handleClick}
        className="group flex gap-3 rounded-xl border p-2 outline-ring transition-colors hover:border-primary focus-visible:outline-2"
      >
        <span className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-muted">
          <Photo src={listing.images[0]} alt="" sizes="80px" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="line-clamp-1 font-heading font-bold group-hover:text-primary">
            {listing.title}
          </span>
          <span className="block truncate text-sm text-muted-foreground">
            {getConditionName(listing.condition)} · {listing.location}
          </span>
          <span className="tag-left mt-1 inline-block bg-marigold py-0.5 pr-2.5 pl-5 font-heading font-bold text-marigold-foreground [--tag-point:10px]">
            {formatMoney(listing.price)}
          </span>
        </span>
      </Link>
    </motion.div>
  );
}
