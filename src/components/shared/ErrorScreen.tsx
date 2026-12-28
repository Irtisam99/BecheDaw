"use client";

import { useEffect } from "react";
import Link from "next/link";
import StatusScreen from "@/components/dashboard/StatusScreen";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ErrorScreenProps = { error: unknown; retry: () => void };

// Next.js shows this when a page breaks. See the error.tsx files.
export default function ErrorScreen({ error, retry }: ErrorScreenProps) {
  useEffect(() => {
    console.error(error); // for us, in the browser console
  }, [error]);

  return (
    <StatusScreen
      tag="Oops"
      title="Something broke on this page"
      text="It is not your fault. Try it again, or go back to the homepage."
    >
      <div className="flex flex-wrap justify-center gap-3">
        <Button
          onClick={retry}
          className="h-12 bg-marigold px-6 text-base text-marigold-foreground hover:bg-marigold/85"
        >
          Try again
        </Button>
        <Link
          href="/"
          className={cn(
            buttonVariants({ variant: "ghost" }),
            "h-12 px-6 text-base hover:bg-brand-foreground/10 hover:text-brand-foreground"
          )}
        >
          Go to the homepage
        </Link>
      </div>
    </StatusScreen>
  );
}
