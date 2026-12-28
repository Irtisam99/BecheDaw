import { useRef, useState } from "react";
import type { Page } from "@/lib/types";
import { useApi } from "./useApi";

// Everything a table page needs: search, filters, pages and loading.
// "filters" are added to the address, like { status: "pending" }.
export function useList<T, Extra = unknown>(
  path: string,
  filters: Record<string, string> = {}
) {
  const [text, setText] = useState(""); // what is typed
  const [search, setSearch] = useState(""); // what we really search for
  const [pageOf, setPageOf] = useState({ query: "", page: 1 });
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const params = new URLSearchParams();
  if (search) params.set("search", search);
  for (const [name, value] of Object.entries(filters)) {
    if (value) params.set(name, value);
  }

  // When the search or a filter changes, start from page 1 again.
  const query = params.toString();
  const page = pageOf.query === query ? pageOf.page : 1;
  params.set("page", String(page));

  const { data, error, isLoading, reload } = useApi<Page<T> & Extra>(
    `${path}?${params}`
  );

  // Wait until the typing stops for a moment, so we don't search every letter.
  const changeText = (newText: string) => {
    setText(newText);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setSearch(newText.trim()), 350);
  };

  return {
    data,
    error,
    isLoading,
    reload,
    text,
    changeText,
    isFiltered: query !== "",
    changePage: (newPage: number) => setPageOf({ query, page: newPage }),
  };
}
