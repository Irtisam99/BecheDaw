import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CategoryWithCount } from "@/lib/types";
import Photo from "./Photo";

type CategoryCardProps = {
  category: CategoryWithCount;
  sizes: string; // how wide the card is on the screen
};

// A photo of a category. It opens the browse page with this category selected.
export default function CategoryCard({ category, sizes }: CategoryCardProps) {
  return (
    <Link
      href={`/listings?category=${category._id}`}
      className="group relative flex h-80 flex-col justify-end overflow-hidden rounded-xl bg-brand text-white outline-offset-[-6px] outline-marigold focus-visible:outline-3"
    >
      <Photo
        src={category.image}
        alt=""
        sizes={sizes}
        className="transition-transform duration-700 group-hover:scale-110"
      />
      {/* Makes the white text easy to read on every photo */}
      <span className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-[#1d1030]/95 via-[#1d1030]/65 to-transparent" />

      {category.listingCount > 0 && (
        <span className="tag-left absolute top-4 right-0 translate-x-3 bg-marigold py-1 pr-5 pl-6 text-sm font-semibold text-marigold-foreground transition-transform duration-300 [--tag-point:12px] group-hover:translate-x-0 group-focus-visible:translate-x-0">
          {category.listingCount}{" "}
          {category.listingCount === 1 ? "listing" : "listings"}
        </span>
      )}

      <span className="relative p-4">
        <span className="flex items-center justify-between gap-2 font-heading text-xl font-bold">
          {category.name}
          <ArrowRight className="size-5 shrink-0 -translate-x-2 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" />
        </span>
        <span className="mt-1 line-clamp-2 text-sm text-white/85">
          {category.description}
        </span>
      </span>
    </Link>
  );
}
