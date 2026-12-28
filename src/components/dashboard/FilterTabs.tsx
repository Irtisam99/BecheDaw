"use client";

import { useEffect, useId, useRef } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type FilterTabsProps<T extends string> = {
  label: string; // for screen readers
  options: { value: T; name: string }[];
  value: T;
  onChange: (value: T) => void;
};

// Buttons in a row. The background slides to the chosen one.
export default function FilterTabs<T extends string>({
  label,
  options,
  value,
  onChange,
}: FilterTabsProps<T>) {
  const id = useId();
  const row = useRef<HTMLDivElement>(null);

  // On a phone the chosen button can be outside of the screen. Scroll to it.
  useEffect(() => {
    const chosen = row.current?.querySelector<HTMLElement>("[aria-pressed=true]");
    row.current?.scrollTo({ left: (chosen?.offsetLeft ?? 0) - 48 });
  }, [value]);

  return (
    <div
      ref={row}
      role="group"
      aria-label={label}
      className="relative flex w-fit max-w-full gap-1 overflow-x-auto [scrollbar-width:none] rounded-lg bg-muted p-1"
    >
      {options.map((option) => {
        const selected = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              "relative h-9 shrink-0 cursor-pointer rounded-md px-4 font-medium outline-ring transition-colors focus-visible:outline-2",
              selected
                ? "text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {selected && (
              <motion.span
                layoutId={id}
                className="absolute inset-0 rounded-md bg-primary"
                transition={{ type: "spring", stiffness: 400, damping: 34 }}
              />
            )}
            <span className="relative">{option.name}</span>
          </button>
        );
      })}
    </div>
  );
}
