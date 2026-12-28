"use client";

import { EmptyMessage, ErrorMessage } from "@/components/dashboard/Messages";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/hooks/useApi";
import type { Listing } from "@/lib/types";
import ListingForm from "./ListingForm";

// Loads the listing first, then fills the form with it.
export default function EditListing({ id }: { id: string }) {
  const { data, error, reload } = useApi<Listing>(`/listings/mine/${id}`);

  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  if (!data) return <Skeleton aria-label="Loading" className="h-150" />;
  if (data.status === "sold") {
    return (
      <EmptyMessage
        title="This item is sold"
        text="A sold listing can't change any more, because it belongs to an order."
      />
    );
  }
  return <ListingForm listing={data} />;
}
