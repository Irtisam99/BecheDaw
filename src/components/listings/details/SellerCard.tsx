import { Package, Star } from "lucide-react";
import PersonCell from "@/components/dashboard/PersonCell";
import { formatDate } from "@/lib/format";
import type { ListingDetails } from "@/lib/types";

// Who sells it, and how happy earlier buyers were
export default function SellerCard({ seller }: { seller: ListingDetails["seller"] }) {
  const { rating, listingCount } = seller;

  return (
    <section className="rounded-xl border bg-card p-5 sm:p-6">
      <h2 className="mb-4 font-heading text-2xl font-bold">About the seller</h2>
      <PersonCell
        name={seller.businessName || seller.name}
        detail={
          seller.createdAt
            ? `Member since ${formatDate(seller.createdAt)}`
            : undefined
        }
        image={seller.profileImage}
      />

      <div className="mt-5 grid grid-cols-2 divide-x rounded-lg bg-muted py-4 text-center">
        <div className="px-2">
          <p className="flex items-center justify-center gap-1.5 font-heading text-2xl font-bold">
            <Star className="size-5 fill-marigold text-marigold" />
            {rating.count > 0 ? rating.average.toFixed(1) : "New"}
          </p>
          <p className="text-sm text-muted-foreground">
            {rating.count > 0
              ? `${rating.count} ${rating.count === 1 ? "review" : "reviews"}`
              : "No reviews yet"}
          </p>
        </div>
        <div className="px-2">
          <p className="flex items-center justify-center gap-1.5 font-heading text-2xl font-bold">
            <Package className="size-5 text-primary" />
            {listingCount}
          </p>
          <p className="text-sm text-muted-foreground">For sale now</p>
        </div>
      </div>

      {seller.businessDescription && (
        <p className="mt-4 wrap-anywhere">{seller.businessDescription}</p>
      )}
    </section>
  );
}
