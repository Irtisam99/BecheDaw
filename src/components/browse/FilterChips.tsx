"use client";

import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { type BrowseFilters, toggleCondition } from "@/lib/browse";
import { getConditionName } from "@/lib/conditions";
import { formatMoney } from "@/lib/format";

type FilterChipsProps = {
  filters: BrowseFilters;
  categoryName?: string;
  onChange: (changes: Partial<BrowseFilters>) => void;
  onClear: () => void;
};

type Chip = { name: string; remove: Partial<BrowseFilters> };

// ৳500 to ৳2,000, or only one side of it
function getPriceText(minPrice: string, maxPrice: string) {
  const min = formatMoney(Number(minPrice));
  const max = formatMoney(Number(maxPrice));
  if (minPrice && maxPrice) return `${min} to ${max}`;
  return minPrice ? `From ${min}` : `Up to ${max}`;
}

// One small price tag for every filter that is on. Click it to remove the filter.
export default function FilterChips({
  filters,
  categoryName,
  onChange,
  onClear,
}: FilterChipsProps) {
  const { search, category, condition, minPrice, maxPrice, location } = filters;

  const chips: Chip[] = [];
  if (search) chips.push({ name: `"${search}"`, remove: { search: "" } });
  if (category) {
    chips.push({ name: categoryName ?? "Category", remove: { category: "" } });
  }
  for (const value of condition.split(",").filter(Boolean)) {
    chips.push({
      name: getConditionName(value),
      remove: { condition: toggleCondition(condition, value) },
    });
  }
  if (minPrice || maxPrice) {
    chips.push({
      name: getPriceText(minPrice, maxPrice),
      remove: { minPrice: "", maxPrice: "" },
    });
  }
  if (location) chips.push({ name: location, remove: { location: "" } });

  return (
    <ul aria-label="Active filters" className="flex flex-wrap gap-2 not-empty:mt-4">
      <AnimatePresence mode="popLayout" initial={false}>
        {chips.map((chip) => (
          <motion.li
            key={chip.name}
            layout
            initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ type: "spring", stiffness: 350, damping: 20 }}
            className="max-w-full"
          >
            <button
              type="button"
              onClick={() => onChange(chip.remove)}
              aria-label={`Remove filter ${chip.name}`}
              className="tag-left flex h-10 max-w-full cursor-pointer items-center gap-2 bg-secondary pr-3 pl-7 font-medium text-secondary-foreground transition-colors [--tag-point:14px] hover:bg-marigold hover:text-marigold-foreground focus-visible:bg-marigold focus-visible:text-marigold-foreground"
            >
              <span className="truncate">{chip.name}</span>
              <X className="size-4 shrink-0" />
            </button>
          </motion.li>
        ))}
        {chips.length > 1 && (
          <motion.li key="clear all" layout exit={{ opacity: 0 }}>
            <button
              type="button"
              onClick={onClear}
              className="h-10 cursor-pointer px-2 font-medium text-primary underline-offset-4 hover:underline"
            >
              Clear all
            </button>
          </motion.li>
        )}
      </AnimatePresence>
    </ul>
  );
}
