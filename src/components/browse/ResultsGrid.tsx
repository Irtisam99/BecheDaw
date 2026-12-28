"use client";

import { AnimatePresence, motion } from "motion/react";
import { EmptyMessage } from "@/components/dashboard/Messages";
import ListingCard from "@/components/listings/ListingCard";
import { Button } from "@/components/ui/button";
import SaveButton from "@/components/wishlist/SaveButton";
import type { ListingCardData } from "@/lib/types";

export const gridClass = "grid gap-5 sm:grid-cols-2 xl:grid-cols-3";

type ResultsGridProps = { listings: ListingCardData[]; onClear: () => void };

export default function ResultsGrid({ listings, onClear }: ResultsGridProps) {
  if (listings.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-xl border bg-card pb-12">
        <EmptyMessage
          title="Nothing found"
          text="Try a shorter word, or remove a filter."
        />
        <Button onClick={onClear} className="-mt-6 h-12 px-6 text-base">
          Show all listings
        </Button>
      </div>
    );
  }

  // "layout" lets a card slide to its new place when the filters change.
  return (
    <ul className={gridClass}>
      <AnimatePresence mode="popLayout">
        {listings.map((listing, index) => (
          <motion.li
            key={listing._id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.35, delay: index * 0.04 },
            }}
            exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.15 } }}
          >
            <ListingCard listing={listing}>
              <SaveButton listing={listing} />
            </ListingCard>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
