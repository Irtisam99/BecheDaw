import Link from "next/link";
import { MapPin } from "lucide-react";
import Photo from "@/components/shared/Photo";
import { buttonVariants } from "@/components/ui/button";
import { getConditionName } from "@/lib/conditions";
import { formatMoney } from "@/lib/format";
import type { ListingCardData } from "@/lib/types";
import { cn } from "@/lib/utils";

type ListingCardProps = {
  listing: ListingCardData;
  children?: React.ReactNode; // a button in the corner of the photo
};

// One product. "h-full" makes every card in a row the same height.
export default function ListingCard({ listing, children }: ListingCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-colors hover:border-primary/50">
      <div className="relative">
        <div className="relative aspect-4/3 overflow-hidden bg-muted">
          <Photo
            src={listing.images[0]}
            alt={listing.title}
            sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 85vw"
            className="transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <span className="absolute top-3 left-3 rounded-md bg-card px-2.5 py-1 text-sm font-medium">
          {getConditionName(listing.condition)}
        </span>

        {children && <div className="absolute top-3 right-3">{children}</div>}

        {/* The price tag swings from its hole when you point at the card */}
        <p className="tag-left absolute right-0 -bottom-5 origin-left bg-marigold py-1.5 pr-4 pl-10 font-heading text-xl font-bold text-marigold-foreground transition-transform duration-300 [--tag-point:18px] group-hover:-rotate-4">
          <span className="absolute top-1/2 left-4 size-2.5 -translate-y-1/2 rounded-full bg-card" />
          {formatMoney(listing.price)}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-4 pt-7">
        <p className="text-sm text-muted-foreground">
          {listing.category?.name ?? "Other"}
        </p>
        <h3 className="mt-0.5 line-clamp-1 font-heading text-lg font-bold">
          {listing.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-muted-foreground">
          {listing.description}
        </p>
        <p className="mt-3 mb-4 flex items-center gap-1.5 text-sm">
          <MapPin className="size-4 shrink-0 text-primary" />
          <span className="truncate">{listing.location}</span>
        </p>
        <Link
          href={`/listings/${listing._id}`}
          aria-label={`View details of ${listing.title}`}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "mt-auto h-11 w-full text-base group-hover:bg-primary group-hover:text-primary-foreground dark:group-hover:bg-primary"
          )}
        >
          View Details
        </Link>
      </div>
    </article>
  );
}
