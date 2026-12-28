import { Skeleton } from "@/components/ui/skeleton";

// Next.js shows this while the listings are loading.
export default function Loading() {
  return (
    <div aria-label="Loading listings">
      <div className="bg-brand">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <Skeleton className="h-5 w-32 bg-white/15" />
          <Skeleton className="mt-3 h-11 w-72 max-w-full bg-white/15" />
          <Skeleton className="mt-3 h-7 w-96 max-w-full bg-white/15" />
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[16rem_1fr]">
        <div className="hidden space-y-3 lg:block">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((row) => (
            <Skeleton key={row} className="h-9" />
          ))}
        </div>
        <div>
          <Skeleton className="ml-auto h-11 w-full sm:w-48" />
          <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((card) => (
              <Skeleton key={card} className="h-116" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
