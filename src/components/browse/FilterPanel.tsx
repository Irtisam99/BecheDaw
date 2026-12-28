"use client";

import { useId } from "react";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { type BrowseFilters, toggleCondition } from "@/lib/browse";
import { conditions } from "@/lib/conditions";
import type { CategoryWithCount } from "@/lib/types";
import { cn } from "@/lib/utils";

type FilterPanelProps = {
  filters: BrowseFilters;
  categories: CategoryWithCount[];
  onChange: (changes: Partial<BrowseFilters>) => void;
};

const optionClass =
  "relative flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-left outline-ring transition-colors focus-visible:outline-2 lg:min-h-10";

// On the left of the page on a computer, and inside a drawer on a phone
export default function FilterPanel({
  filters,
  categories,
  onChange,
}: FilterPanelProps) {
  const id = useId(); // the panel can be on the page twice, so ids must differ

  return (
    <div className="space-y-7">
      <section>
        <h2 className="mb-2 font-heading text-lg font-bold">Category</h2>
        <ul>
          {[{ _id: "", name: "All categories", listingCount: undefined }, ...categories].map(
            (category) => {
              const isOpen = category._id === filters.category;
              return (
                <li key={category._id}>
                  <button
                    type="button"
                    aria-pressed={isOpen}
                    onClick={() => onChange({ category: category._id })}
                    className={cn(
                      optionClass,
                      isOpen
                        ? "font-semibold text-primary-foreground"
                        : "hover:bg-muted"
                    )}
                  >
                    {/* One purple background that slides to the open category */}
                    {isOpen && (
                      <motion.span
                        layoutId={`${id}-category`}
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                        className="absolute inset-0 rounded-lg bg-primary"
                      />
                    )}
                    <span className="relative flex-1">{category.name}</span>
                    <span className="relative text-sm tabular-nums opacity-75">
                      {category.listingCount}
                    </span>
                  </button>
                </li>
              );
            }
          )}
        </ul>
      </section>

      <section>
        <h2 className="mb-2 font-heading text-lg font-bold">Condition</h2>
        <ul>
          {conditions.map(({ value, name }) => {
            const isOn = filters.condition.split(",").includes(value);
            return (
              <li key={value}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isOn}
                  onClick={() =>
                    onChange({ condition: toggleCondition(filters.condition, value) })
                  }
                  className={cn(optionClass, "hover:bg-muted")}
                >
                  <span
                    className={cn(
                      "grid size-5 place-items-center rounded border transition-colors",
                      isOn
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-muted-foreground/60 bg-card"
                    )}
                  >
                    {isOn && (
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}>
                        <Check className="size-4" strokeWidth={3} />
                      </motion.span>
                    )}
                  </span>
                  {name}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <PriceAndPlace
        // A new "key" empties the fields when these filters are removed
        key={`${filters.minPrice} ${filters.maxPrice} ${filters.location}`}
        id={id}
        filters={filters}
        onChange={onChange}
      />
    </div>
  );
}

type PriceAndPlaceProps = {
  id: string;
  filters: BrowseFilters;
  onChange: FilterPanelProps["onChange"];
};

// These have a button, so we don't search again after every letter.
function PriceAndPlace({ id, filters, onChange }: PriceAndPlaceProps) {
  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    let minPrice = String(data.get("minPrice"));
    let maxPrice = String(data.get("maxPrice"));

    // Typed the wrong way around? Then change their places.
    if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
      [minPrice, maxPrice] = [maxPrice, minPrice];
    }
    onChange({ minPrice, maxPrice, location: String(data.get("location")).trim() });
  };

  const inputClass = "h-11 bg-card px-3 md:text-base";

  return (
    <form onSubmit={handleSubmit} className="space-y-4 px-0.5">
      <fieldset>
        <legend className="mb-2 font-heading text-lg font-bold">Price (৳)</legend>
        <div className="flex items-center gap-2">
          <Input
            type="number"
            name="minPrice"
            min={0}
            step={1}
            inputMode="numeric"
            aria-label="Lowest price"
            placeholder="From"
            defaultValue={filters.minPrice}
            className={inputClass}
          />
          <span aria-hidden className="text-muted-foreground">
            to
          </span>
          <Input
            type="number"
            name="maxPrice"
            min={0}
            step={1}
            inputMode="numeric"
            aria-label="Highest price"
            placeholder="Any"
            defaultValue={filters.maxPrice}
            className={inputClass}
          />
        </div>
      </fieldset>
      <div>
        <label
          htmlFor={`${id}-location`}
          className="mb-2 block font-heading text-lg font-bold"
        >
          Location
        </label>
        <Input
          id={`${id}-location`}
          name="location"
          maxLength={80}
          placeholder="Area or city"
          defaultValue={filters.location}
          className={inputClass}
        />
      </div>
      <Button type="submit" variant="secondary" className="h-11 w-full text-base">
        Apply price and location
      </Button>
    </form>
  );
}
