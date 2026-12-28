"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { AdminStats } from "@/lib/types";
import { cn } from "@/lib/utils";

// Big price tags for things only an admin can finish.
// A tag is marigold when something is waiting, and grey when it is done.
export default function WaitingTags({
  waiting,
}: {
  waiting: AdminStats["waiting"];
}) {
  const tags = [
    {
      name: "Listings to review",
      count: waiting.listings,
      href: "/dashboard/admin/listings?status=pending",
    },
    {
      name: "Seller applications",
      count: waiting.applications,
      href: "/dashboard/admin/sellers?view=applications",
    },
    {
      name: "New sellers",
      count: waiting.sellers,
      href: "/dashboard/admin/sellers?status=pending",
    },
    {
      name: "Refund requests",
      count: waiting.refunds,
      href: "/dashboard/admin/orders?refund=requested",
    },
  ];

  return (
    <section>
      <h2 className="font-heading text-xl font-bold">Waiting for you</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {tags.map((tag, index) => (
          <motion.div
            key={tag.name}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ x: -6 }}
            transition={{ type: "spring", stiffness: 260, damping: 24, delay: index * 0.05 }}
          >
            <Link
              href={tag.href}
              className={cn(
                "group tag-left relative flex h-20 items-center gap-4 pr-5 pl-14 [--tag-point:28px] focus-visible:underline",
                tag.count > 0
                  ? "bg-marigold text-marigold-foreground"
                  : "bg-muted text-muted-foreground"
              )}
            >
              <span className="absolute top-1/2 left-6 size-3 -translate-y-1/2 rounded-full bg-background" />
              <span className="font-heading text-3xl font-bold tabular-nums">
                {tag.count}
              </span>
              <span className="leading-tight font-medium">{tag.name}</span>
              <ArrowRight className="ml-auto size-5 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
