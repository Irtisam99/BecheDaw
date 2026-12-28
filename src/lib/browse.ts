// The filters of the browse page. They live in the page address, so people can
// share a search, and the back button works.

export type BrowseFilters = {
  search: string;
  category: string; // the id of one category
  condition: string; // like "used,like-new"
  minPrice: string;
  maxPrice: string;
  location: string;
  sort: string;
  page: string;
};

export const emptyFilters: BrowseFilters = {
  search: "",
  category: "",
  condition: "",
  minPrice: "",
  maxPrice: "",
  location: "",
  sort: "",
  page: "",
};

export const sortOptions = [
  { value: "", name: "Newest first" },
  { value: "price-low", name: "Lowest price" },
  { value: "price-high", name: "Highest price" },
  { value: "views", name: "Most viewed" },
];

type SearchParams = Record<string, string | string[] | undefined>;

// ?search=phone&page=2 -> { search: "phone", page: "2", ... }
export function readFilters(params: SearchParams): BrowseFilters {
  const filters = { ...emptyFilters };
  for (const name of Object.keys(filters) as (keyof BrowseFilters)[]) {
    const value = params[name];
    if (typeof value === "string") filters[name] = value.trim();
  }
  return filters;
}

// The other way around. Empty filters are left out to keep the address short.
export function getBrowseUrl(filters: Partial<BrowseFilters>) {
  const params = new URLSearchParams();
  for (const [name, value] of Object.entries(filters)) {
    if (value) params.set(name, value);
  }
  const query = params.toString();
  return query ? `/listings?${query}` : "/listings";
}

// Adds a condition, or removes it when it is already there.
export function toggleCondition(conditions: string, value: string) {
  const list = conditions.split(",").filter(Boolean);
  return list.includes(value)
    ? list.filter((item) => item !== value).join(",")
    : [...list, value].join(",");
}
