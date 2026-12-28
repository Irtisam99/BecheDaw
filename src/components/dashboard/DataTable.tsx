"use client";

import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Page } from "@/lib/types";
import { cn } from "@/lib/utils";
import { EmptyMessage, ErrorMessage } from "./Messages";

export type Column<T> = {
  title: string;
  cell: (item: T) => React.ReactNode;
  isRight?: boolean; // for money and buttons
};

type DataTableProps<T> = {
  // What useList gives back
  list: {
    data?: Page<T>;
    error?: string;
    isLoading: boolean;
    isFiltered: boolean;
    reload: () => void;
    changePage: (page: number) => void;
  };
  columns: Column<T>[];
  empty: { title: string; text: string };
};

// One table for every page. On phones and tablets each row becomes a card.
export default function DataTable<T extends { _id: string }>({
  list,
  columns,
  empty,
}: DataTableProps<T>) {
  const { data, error, isLoading, isFiltered, reload, changePage } = list;

  if (error) {
    return (
      <Frame>
        <ErrorMessage message={error} onRetry={reload} />
      </Frame>
    );
  }

  // First load: grey rows instead of an empty screen
  if (!data) {
    return (
      <Frame>
        <div aria-label="Loading" className="space-y-3 p-4">
          {[1, 2, 3, 4, 5, 6].map((row) => (
            <Skeleton key={row} className="h-14 w-full" />
          ))}
        </div>
      </Frame>
    );
  }

  if (data.items.length === 0) {
    return (
      <Frame>
        {isFiltered ? (
          <EmptyMessage
            title="Nothing found"
            text="Try another word, or change the filter."
          />
        ) : (
          <EmptyMessage {...empty} />
        )}
      </Frame>
    );
  }

  return (
    <Frame>
      <table
        aria-busy={isLoading}
        className={cn(
          "w-full transition-opacity max-xl:block",
          isLoading && "opacity-50"
        )}
      >
        <thead className="border-b max-xl:hidden">
          <tr>
            {columns.map((column) => (
              <th
                key={column.title}
                scope="col"
                className={cn(
                  "px-4 py-3 text-left text-sm font-medium text-muted-foreground",
                  column.isRight && "text-right"
                )}
              >
                {column.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y max-xl:block">
          {data.items.map((item, index) => (
            <motion.tr
              key={item._id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: index * 0.03 }}
              className="transition-colors hover:bg-muted/50 max-xl:grid max-xl:gap-x-12 max-xl:gap-y-2.5 max-xl:p-4 md:max-xl:grid-cols-2"
            >
              {columns.map((column, columnIndex) => (
                <td
                  key={column.title}
                  className={cn(
                    "xl:max-w-72 xl:px-4 xl:py-3",
                    column.isRight && "max-xl:col-span-full xl:text-right",
                    // On small screens: the title on the left, the value on the right
                    columnIndex === 0
                      ? "max-xl:col-span-full max-xl:block max-xl:pb-1"
                      : "max-xl:flex max-xl:items-center max-xl:justify-between max-xl:gap-4"
                  )}
                >
                  {columnIndex > 0 && (
                    <span className="text-sm text-muted-foreground xl:hidden">
                      {column.title}
                    </span>
                  )}
                  {column.cell(item)}
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </table>

      <div className="flex items-center justify-between gap-4 border-t px-4 py-3">
        <p className="text-sm text-muted-foreground">
          {data.total} in total, page {data.page} of {data.pages}
        </p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            aria-label="Previous page"
            disabled={data.page <= 1 || isLoading}
            onClick={() => changePage(data.page - 1)}
            className="size-10"
          >
            <ChevronLeft className="size-5" />
          </Button>
          <Button
            variant="outline"
            aria-label="Next page"
            disabled={data.page >= data.pages || isLoading}
            onClick={() => changePage(data.page + 1)}
            className="size-10"
          >
            <ChevronRight className="size-5" />
          </Button>
        </div>
      </div>
    </Frame>
  );
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card">{children}</div>
  );
}
