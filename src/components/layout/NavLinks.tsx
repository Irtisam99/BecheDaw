"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { getSellHref, isActiveLink, navLinks } from "@/lib/links";
import { cn } from "@/lib/utils";

type NavLinksProps = { role?: string | null }; // empty for visitors

// The row of links under the search bar (desktop only)
export default function NavLinks({ role }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="mx-auto flex h-13 max-w-7xl items-center gap-1 px-6 pb-3"
    >
      {navLinks.map((link) => {
        const active = isActiveLink(pathname, link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative py-2 pr-4 pl-7 font-medium transition-colors",
              active
                ? "text-marigold-foreground"
                : "text-muted-foreground hover:text-primary"
            )}
          >
            {/* The price tag slides to the active link */}
            {active && (
              <motion.span
                layoutId="active-tag"
                className="tag-left absolute inset-0 bg-marigold [--tag-point:14px]"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              >
                <span className="absolute top-1/2 left-3 size-1.5 -translate-y-1/2 rounded-full bg-card" />
              </motion.span>
            )}
            <span className="relative">{link.name}</span>
          </Link>
        );
      })}

      <Link
        href={getSellHref(role)}
        className="group ml-auto flex items-center gap-2 py-2 font-semibold text-primary"
      >
        Start selling
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </nav>
  );
}
