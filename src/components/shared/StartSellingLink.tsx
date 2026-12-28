"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { getSellHref } from "@/lib/links";
import { cn } from "@/lib/utils";

// The main button of the homepage. Where it goes depends on who is logged in.
export default function StartSellingLink() {
  const { data: session } = authClient.useSession();

  return (
    <Link
      href={getSellHref(session?.user.role)}
      className={cn(
        buttonVariants(),
        "group h-13 gap-2 bg-marigold px-5 text-lg text-marigold-foreground hover:bg-marigold/85 sm:px-7"
      )}
    >
      Start Selling
      <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
