"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

const words = ["", "Bad", "Not good", "Okay", "Good", "Excellent"];

type StarPickerProps = { value: number; onChange: (value: number) => void };

// Five stars to click. They fill up while you point at them.
export default function StarPicker({ value, onChange }: StarPickerProps) {
  const [hovered, setHovered] = useState(0);
  const shown = hovered || value;

  return (
    <div className="flex items-center gap-3">
      <div
        role="radiogroup"
        aria-label="Your rating"
        onPointerLeave={() => setHovered(0)}
        className="flex"
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <label
            key={star}
            onPointerEnter={() => setHovered(star)}
            className="cursor-pointer rounded-md p-1 outline-ring has-focus-visible:outline-2"
          >
            <input
              type="radio"
              name="rating"
              value={star}
              checked={value === star}
              onChange={() => onChange(star)}
              aria-label={`${star} of 5, ${words[star]}`}
              className="sr-only"
            />
            <motion.span
              whileTap={{ scale: 0.8 }}
              animate={{ scale: star === shown ? 1.15 : 1 }}
              className="block"
            >
              <Star
                className={cn(
                  "size-9 transition-colors",
                  star <= shown
                    ? "fill-marigold text-marigold"
                    : "text-muted-foreground/40"
                )}
              />
            </motion.span>
          </label>
        ))}
      </div>
      <span className="font-medium">{words[shown]}</span>
    </div>
  );
}
