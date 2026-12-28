"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

// The logo is a letter "b" shaped like a price tag.
// The round part of the "b" is the hole in the tag.
// "short" hides ".com" on phones, to save space.
export default function Logo({ short = false }: { short?: boolean }) {
  return (
    <motion.div whileHover="swing">
      <Link
        href="/"
        className="flex items-center gap-2 font-heading text-xl font-bold"
      >
        <motion.svg
          viewBox="0 0 40 42"
          className="size-9"
          aria-hidden="true"
          style={{ transformOrigin: "25% 10%" }}
          variants={{ swing: { rotate: [0, 12, -8, 4, 0] } }}
          transition={{ duration: 0.7 }}
        >
          <path
            fill="currentColor"
            fillRule="evenodd"
            d="M8 2h4a3 3 0 0 1 3 3v8h9a3 3 0 0 1 2.2 1l9.9 10.5a3 3 0 0 1 0 4L26.2 39a3 3 0 0 1-2.2 1H8a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3Zm12 19.5a5 5 0 1 0 0 10a5 5 0 0 0 0-10Z"
          />
        </motion.svg>
        <span>
          Bechedaw
          <span className={cn("opacity-70", short && "max-sm:hidden")}>.com</span>
        </span>
      </Link>
    </motion.div>
  );
}
