"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type HangingTagProps = {
  stringClass: string; // how long the string is, like "h-32"
  className?: string; // color and size of the tag
  children: React.ReactNode;
};

// A price tag on a string. It swings when it appears and on hover.
export default function HangingTag({
  stringClass,
  className,
  children,
}: HangingTagProps) {
  return (
    <motion.div
      initial={{ rotate: 7 }}
      animate={{ rotate: 0 }}
      whileHover={{ rotate: -3 }}
      transition={{ type: "spring", stiffness: 60, damping: 4 }}
      className="flex origin-top flex-col items-center"
    >
      {/* The string ends inside the hole */}
      <span
        className={cn("relative z-10 w-0.5 bg-brand-foreground/50", stringClass)}
      />
      <div
        className={cn(
          "tag-top relative -mt-9 px-5 pt-16 pb-6 text-center text-marigold-foreground [--tag-point:36px]",
          className
        )}
      >
        <span className="absolute top-7 left-1/2 size-4 -translate-x-1/2 rounded-full bg-brand" />
        {children}
      </div>
    </motion.div>
  );
}
