import { formatMoney } from "@/lib/format";
import type { ListingDetails } from "@/lib/types";
import BuyButton from "./BuyButton";

// Only on phones and tablets: the price and the button stay at the bottom of
// the screen. "sticky" makes the bar stop above the footer.
export default function BuyBar({ listing }: { listing: ListingDetails }) {
  return (
    <div className="sticky bottom-0 z-30 -mx-4 mt-8 flex items-center gap-4 border-t bg-card px-4 py-3 sm:-mx-6 sm:px-6 lg:hidden">
      <p className="font-heading text-2xl font-bold">
        {formatMoney(listing.price)}
      </p>
      <BuyButton listing={listing} className="ml-auto h-12 flex-1 sm:max-w-60" />
    </div>
  );
}
