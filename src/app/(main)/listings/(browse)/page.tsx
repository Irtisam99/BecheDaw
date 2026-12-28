import type { Metadata } from "next";
import BrowsePage from "@/components/browse/BrowsePage";
import { getBrowseUrl, readFilters } from "@/lib/browse";
import { getPublicData } from "@/lib/public-api";
import type { CategoryWithCount, ListingCardData, Page } from "@/lib/types";

export const metadata: Metadata = {
  title: "Browse listings | Bechedaw",
  description: "Find pre-owned phones, furniture, books and more near you.",
};

// Reads the filters from the address and loads the listings on our server.
// The brackets in the folder name (browse) are not part of the address. They
// keep loading.tsx away from the page of one listing.
export default async function ListingsPage({
  searchParams,
}: PageProps<"/listings">) {
  const filters = readFilters(await searchParams);

  const [results, categories] = await Promise.all([
    getPublicData<Page<ListingCardData>>(getBrowseUrl(filters)),
    getPublicData<CategoryWithCount[]>("/categories"),
  ]);

  return (
    <BrowsePage
      filters={filters}
      results={results}
      categories={categories ?? []}
    />
  );
}
