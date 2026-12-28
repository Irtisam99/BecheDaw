"use client";

import { useOptimistic, useTransition } from "react";
import { useRouter } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import SelectFilter from "@/components/dashboard/SelectFilter";
import LoadError from "@/components/shared/LoadError";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  type BrowseFilters,
  emptyFilters,
  getBrowseUrl,
  sortOptions,
} from "@/lib/browse";
import type { CategoryWithCount, ListingCardData, Page } from "@/lib/types";
import { cn } from "@/lib/utils";
import BrowseHeader from "./BrowseHeader";
import FilterChips from "./FilterChips";
import FilterPanel from "./FilterPanel";
import Pagination from "./Pagination";
import ResultsGrid from "./ResultsGrid";

type BrowsePageProps = {
  filters: BrowseFilters;
  results?: Page<ListingCardData> | null;
  categories: CategoryWithCount[];
};

export default function BrowsePage({
  filters: savedFilters,
  results,
  categories,
}: BrowsePageProps) {
  const router = useRouter();
  const [isLoading, startTransition] = useTransition();

  // The new filters show at once, while the server still looks for listings.
  const [filters, setFilters] = useOptimistic(savedFilters);

  // Every filter does its work with this function. It opens the same page with
  // a new address, and the server sends the new listings.
  const change = (changes: Partial<BrowseFilters>) => {
    const newFilters = { ...filters, page: "", ...changes };
    startTransition(() => {
      setFilters(newFilters);
      // Another page of results starts at the top. A filter keeps your place.
      router.push(getBrowseUrl(newFilters), { scroll: "page" in changes });
    });
  };

  // "Clear all" keeps the sorting.
  const clear = () => change({ ...emptyFilters, sort: filters.sort });

  const category = categories.find(({ _id }) => _id === filters.category);
  const panel = (
    <FilterPanel filters={filters} categories={categories} onChange={change} />
  );

  return (
    <>
      <BrowseHeader
        category={category}
        search={filters.search}
        total={results?.total}
      />

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[16rem_1fr]">
        <aside
          aria-label="Filters"
          className="sticky top-32 hidden max-h-[calc(100dvh-9rem)] self-start overflow-y-auto pr-3 pb-4 [scrollbar-width:thin] lg:block"
        >
          {panel}
        </aside>

        <section aria-label="Listings" className="min-w-0">
          <div className="flex gap-3 sm:justify-end">
            <Sheet>
              <SheetTrigger
                render={
                  <Button
                    variant="outline"
                    className="h-11 flex-1 gap-2 bg-card text-base sm:mr-auto sm:flex-none sm:px-5 lg:hidden"
                  />
                }
              >
                <SlidersHorizontal className="size-5" />
                Filters
              </SheetTrigger>
              <SheetContent side="left" className="w-full! gap-0 text-base">
                <SheetTitle className="border-b p-5 text-xl font-bold">
                  Filters
                </SheetTitle>
                <div className="flex-1 overflow-y-auto p-5">{panel}</div>
                <div className="border-t p-4">
                  <SheetClose
                    render={<Button className="h-12 w-full text-base" />}
                  >
                    {isLoading || !results
                      ? "Show listings"
                      : `Show ${results.total} ${results.total === 1 ? "listing" : "listings"}`}
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>

            <SelectFilter
              label="Sort by"
              options={sortOptions}
              value={filters.sort}
              onChange={(sort) => change({ sort })}
              className="flex-1 sm:w-48 sm:flex-none"
            />
          </div>

          <FilterChips
            filters={filters}
            categoryName={category?.name}
            onChange={change}
            onClear={clear}
          />

          <div
            aria-busy={isLoading}
            className={cn(
              "mt-5 transition-opacity duration-300",
              isLoading && "pointer-events-none opacity-50"
            )}
          >
            {results ? (
              <>
                <ResultsGrid listings={results.items} onClear={clear} />
                <Pagination
                  page={results.page}
                  pages={results.pages}
                  onChange={(page) => change({ page: String(page) })}
                />
              </>
            ) : (
              <LoadError />
            )}
          </div>
        </section>
      </div>
    </>
  );
}
