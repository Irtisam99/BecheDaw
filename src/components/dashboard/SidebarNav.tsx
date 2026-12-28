"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { type getDashboardLinks, isOpenLink } from "./dashboardLinks";

type SidebarNavProps = {
  links: ReturnType<typeof getDashboardLinks>;
  id: string; // the desktop and phone menus need different names
  onNavigate?: () => void;
};

// The links in the sidebar. The marigold price tag slides to the open page.
export default function SidebarNav({ links, id, onNavigate }: SidebarNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Dashboard" className="flex flex-col gap-1">
      {links.map((link) => {
        const active = isOpenLink(pathname, link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group relative flex h-12 items-center gap-3 pr-4 pl-9 text-base font-medium outline-offset-0 outline-marigold transition-colors focus-visible:outline-2",
              active
                ? "text-marigold-foreground"
                : "text-brand-foreground/75 hover:text-brand-foreground"
            )}
          >
            {active && (
              <motion.span
                layoutId={`sidebar-tag-${id}`}
                className="tag-left absolute inset-0 bg-marigold [--tag-point:18px]"
                transition={{ type: "spring", stiffness: 350, damping: 32 }}
              >
                <span className="absolute top-1/2 left-4 size-2 -translate-y-1/2 rounded-full bg-brand" />
              </motion.span>
            )}
            <link.icon className="relative size-5 transition-transform group-hover:scale-110" />
            <span className="relative">{link.name}</span>
          </Link>
        );
      })}
    </nav>
  );
}
