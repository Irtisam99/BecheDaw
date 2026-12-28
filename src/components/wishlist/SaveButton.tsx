"use client";

import { motion } from "motion/react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWishlist } from "./WishlistProvider";

type SaveButtonProps = {
  listing: { _id: string; title: string };
  className?: string;
};

// The heart on a listing. It jumps a little when you save something.
export default function SaveButton({ listing, className }: SaveButtonProps) {
  const { savedIds, canSave, toggle } = useWishlist();
  const isSaved = savedIds.includes(listing._id);

  if (!canSave) return null;

  return (
    <button
      type="button"
      onClick={() => toggle(listing)}
      aria-pressed={isSaved}
      aria-label={`Save ${listing.title}`}
      className={cn(
        "grid size-11 cursor-pointer place-items-center rounded-full bg-card outline-ring transition-colors focus-visible:outline-2",
        className
      )}
    >
      {/* A new "key" makes the heart appear again, so the jump starts again */}
      <motion.span
        key={String(isSaved)}
        initial={{ scale: isSaved ? 0.4 : 1 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.15 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        <Heart
          className={cn("size-5", isSaved && "fill-destructive text-destructive")}
        />
      </motion.span>
    </button>
  );
}
