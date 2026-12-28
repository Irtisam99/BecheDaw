import { getPublicData } from "../public-api";
import type { Category, ListingCardData, Page } from "../types";

// This tells Gemini that it can search our items, and which filters it can use.
// Gemini never opens our database. It only asks us to run this search.
export const searchListingsTool = {
  type: "function" as const,
  name: "search_listings",
  description:
    "Searches the items that are for sale on Bechedaw right now. Every filter is optional.",
  parameters: {
    type: "object",
    properties: {
      search: {
        type: "string",
        description:
          "One or two short English words from the item's name, like 'iphone' or 'study table'. Every word must match, so leave out words like 'used' or 'cheap', and don't put the place here.",
      },
      category: { type: "string", description: "The exact name of a category" },
      conditions: {
        type: "array",
        items: {
          type: "string",
          enum: ["new", "like-new", "used", "refurbished"],
        },
        description:
          "Only when the visitor asks for one exact condition. Everything here is pre-owned, so 'a used phone' needs no condition.",
      },
      minPrice: { type: "integer", description: "The lowest price in taka" },
      maxPrice: { type: "integer", description: "The highest price in taka" },
      location: {
        type: "string",
        description: "One city or area in English, like 'Dhaka' or 'Mirpur'",
      },
      sort: {
        type: "string",
        enum: ["newest", "price-low", "price-high", "views"],
      },
    },
  },
};

// Runs the search that Gemini asked for, with the same public address that the
// Browse Listings page uses. So it only finds approved items, and it never
// gets private information like the email of a seller.
export async function searchListings(
  filters: Record<string, unknown>,
  categories: Category[]
) {
  const params = new URLSearchParams();
  for (const name of ["search", "minPrice", "maxPrice", "location", "sort"]) {
    if (filters[name]) params.set(name, String(filters[name]));
  }
  if (Array.isArray(filters.conditions)) {
    params.set("condition", filters.conditions.join(","));
  }

  // Gemini knows the name of a category, but our server needs the id.
  const categoryName = String(filters.category ?? "").toLowerCase();
  const category = categories.find(
    ({ name }) => name.toLowerCase() === categoryName
  );
  if (category) params.set("category", category._id);

  const items = await getListings(params);
  const search = params.get("search");
  if (items.length > 0 || !search) return items;

  // Nothing fits exactly. Look for the same thing with any price and place, so
  // the assistant can at least offer something close.
  return getListings(new URLSearchParams({ search }));
}

async function getListings(params: URLSearchParams) {
  const page = await getPublicData<Page<ListingCardData>>(`/listings?${params}`);
  if (!page) throw new Error("Our server did not answer the search");
  return page.items;
}
