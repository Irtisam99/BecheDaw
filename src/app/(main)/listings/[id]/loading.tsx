import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div
      aria-label="Loading the listing"
      className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8"
    >
      <Skeleton className="mb-5 h-6 w-64" />
      <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
        <Skeleton className="aspect-4/3" />
        <div>
          <Skeleton className="h-6 w-24" />
          <Skeleton className="mt-3 h-10 w-4/5" />
          <Skeleton className="mt-6 h-18 w-56" />
          <Skeleton className="mt-6 h-40" />
          <Skeleton className="mt-5 h-13" />
        </div>
      </div>
    </div>
  );
}
