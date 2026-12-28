import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type PaginationProps = {
  page: number;
  pages: number;
  onChange: (page: number) => void;
};

// The first page, the last page, and the pages around the open one.
// With 10 pages and page 5 open: 1 ... 4 5 6 ... 10
function getNumbers(page: number, pages: number) {
  const numbers = [1, page - 1, page, page + 1, pages];
  return [...new Set(numbers)].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b);
}

export default function Pagination({ page, pages, onChange }: PaginationProps) {
  if (pages < 2) return null;
  const numbers = getNumbers(page, pages);

  return (
    <nav
      aria-label="Pages"
      className="mt-10 flex items-center justify-center gap-1.5 sm:gap-2"
    >
      <Button
        variant="outline"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        className="size-11 bg-card"
      >
        <ChevronLeft className="size-5" />
      </Button>

      {numbers.map((number, index) => (
        <span key={number} className="flex items-center gap-1.5 sm:gap-2">
          {/* Some numbers are missing between this one and the one before */}
          {index > 0 && number - numbers[index - 1] > 1 && (
            <span className="text-muted-foreground">...</span>
          )}
          <Button
            variant={number === page ? "default" : "ghost"}
            aria-label={`Page ${number}`}
            aria-current={number === page ? "page" : undefined}
            onClick={() => number !== page && onChange(number)}
            className="size-11 text-base tabular-nums"
          >
            {number}
          </Button>
        </span>
      ))}

      <Button
        variant="outline"
        aria-label="Next page"
        disabled={page >= pages}
        onClick={() => onChange(page + 1)}
        className="size-11 bg-card"
      >
        <ChevronRight className="size-5" />
      </Button>
    </nav>
  );
}
