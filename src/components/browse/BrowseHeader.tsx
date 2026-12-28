"use client";

import Link from "next/link";
import { motion } from "motion/react";
import Photo from "@/components/shared/Photo";
import type { CategoryWithCount } from "@/lib/types";

type BrowseHeaderProps = {
  category?: CategoryWithCount;
  search: string;
  total?: number;
};

// The top of the browse page. A category shows its own photo and text.
export default function BrowseHeader({
  category,
  search,
  total,
}: BrowseHeaderProps) {
  const title = search
    ? `Results for "${search}"`
    : (category?.name ?? "Browse listings");
  const text = category?.description ?? "Every item here was checked by our team.";

  return (
    <header className="relative overflow-hidden bg-brand text-white">
      {category && (
        // A new "key" makes the photo fade in when you choose another category
        <motion.div
          key={category._id}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Photo src={category.image} alt="" sizes="100vw" isFirst />
          {/* Makes the white text easy to read on every photo */}
          <span className="absolute inset-0 bg-linear-to-r from-[#1d1030]/95 via-[#1d1030]/75 to-[#1d1030]/30" />
        </motion.div>
      )}

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <nav aria-label="Where you are" className="flex gap-2 text-white/80">
          <Link href="/" className="underline-offset-4 hover:underline">
            Home
          </Link>
          <span aria-hidden>/</span>
          {category ? (
            <Link href="/categories" className="underline-offset-4 hover:underline">
              Categories
            </Link>
          ) : (
            <span>Listings</span>
          )}
        </nav>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div className="min-w-0">
            <h1 className="line-clamp-2 font-heading text-4xl font-bold wrap-anywhere sm:text-5xl">
              {title}
            </h1>
            <p className="mt-2 max-w-2xl text-lg text-white/85">{text}</p>
          </div>
          {total !== undefined && (
            <p
              aria-live="polite"
              className="tag-left bg-marigold py-1.5 pr-4 pl-7 font-semibold text-marigold-foreground [--tag-point:14px]"
            >
              {total} {total === 1 ? "listing" : "listings"}
            </p>
          )}
        </div>
      </div>
    </header>
  );
}
