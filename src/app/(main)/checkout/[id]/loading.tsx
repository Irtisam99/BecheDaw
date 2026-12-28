import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div
      aria-label="Loading the checkout"
      className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8"
    >
      <Skeleton className="h-7 w-44" />
      <Skeleton className="mx-auto mt-4 mb-8 h-14 max-w-md" />
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Skeleton className="h-110" />
        <Skeleton className="h-96 max-lg:order-first max-lg:h-52" />
      </div>
    </div>
  );
}
