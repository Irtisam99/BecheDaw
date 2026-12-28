import Link from "next/link";
import StatusScreen from "@/components/dashboard/StatusScreen";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Shown when notFound() is called in page.tsx
export default function ListingNotFound() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <StatusScreen
        tag="Gone"
        title="This listing is not here any more"
        text="The seller may have removed it. There are more good finds to see."
      >
        <Link
          href="/listings"
          className={cn(
            buttonVariants(),
            "h-12 bg-marigold px-6 text-base text-marigold-foreground hover:bg-marigold/85"
          )}
        >
          Browse listings
        </Link>
      </StatusScreen>
    </div>
  );
}
