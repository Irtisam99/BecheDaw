import { EmptyMessage } from "@/components/dashboard/Messages";
import LoadError from "@/components/shared/LoadError";
import { Skeleton } from "@/components/ui/skeleton";
import { getPublicData } from "@/lib/public-api";
import type { ListingCardData } from "@/lib/types";
import ListingSlider from "./ListingSlider";

// Runs on our Next.js server. The page shows the skeleton below until it is done.
export default async function FeaturedListings() {
  const listings = await getPublicData<ListingCardData[]>("/listings/featured");

  if (!listings) return <LoadError />;
  if (listings.length === 0) {
    return (
      <div className="rounded-xl border bg-card">
        <EmptyMessage
          title="No featured listings yet"
          text="The best finds will show up here. You could be the first to sell something."
        />
      </div>
    );
  }
  return <ListingSlider listings={listings} />;
}

export function FeaturedSkeleton() {
  return (
    <div
      aria-label="Loading featured listings"
      className="grid gap-4 overflow-hidden sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      {["", "max-sm:hidden", "max-lg:hidden", "max-xl:hidden"].map((hidden) => (
        <div key={hidden} className={hidden}>
          <div className="rounded-xl border bg-card p-4">
            <Skeleton className="aspect-4/3 w-full" />
            <Skeleton className="mt-6 h-4 w-1/3" />
            <Skeleton className="mt-3 h-6 w-3/4" />
            <Skeleton className="mt-3 h-12 w-full" />
            <Skeleton className="mt-4 h-11 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
