"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { CalendarDays, Eye, MapPin, Share2, ShieldCheck, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import SaveButton from "@/components/wishlist/SaveButton";
import { getConditionName } from "@/lib/conditions";
import { formatDate, formatMoney } from "@/lib/format";
import type { ListingDetails } from "@/lib/types";
import BuyButton from "./BuyButton";

export default function BuyBox({ listing }: { listing: ListingDetails }) {
  const facts = [
    { icon: Sparkles, name: "Condition", value: getConditionName(listing.condition) },
    { icon: MapPin, name: "Location", value: listing.location },
    { icon: CalendarDays, name: "Listed on", value: formatDate(listing.createdAt) },
    { icon: Eye, name: "Views", value: listing.views },
  ];

  // Phones open their own share menu. Other browsers copy the link.
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: listing.title, url });
      else {
        await navigator.clipboard.writeText(url);
        toast.success("Link copied");
      }
    } catch {
      // The person closed the share menu. Nothing to do.
    }
  };

  return (
    <div className="min-w-0">
      {listing.category && (
        <Link
          href={`/listings?category=${listing.category._id}`}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          {listing.category.name}
        </Link>
      )}
      <h1 className="mt-1 font-heading text-3xl font-bold text-balance wrap-anywhere sm:text-4xl">
        {listing.title}
      </h1>

      {/* The big price tag swings from its hole when the page opens */}
      <motion.p
        initial={{ rotate: 6 }}
        animate={{ rotate: 0 }}
        whileHover={{ rotate: -3 }}
        transition={{ type: "spring", stiffness: 90, damping: 5 }}
        className="tag-left relative mt-5 inline-block origin-[1.6rem_50%] bg-marigold py-3 pr-7 pl-15 font-heading text-4xl font-bold text-marigold-foreground [--tag-point:30px] sm:text-5xl"
      >
        <span className="absolute top-1/2 left-6 size-4 -translate-y-1/2 rounded-full bg-background" />
        {formatMoney(listing.price)}
      </motion.p>

      <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 rounded-xl border bg-card p-5">
        {facts.map((fact) => (
          <div key={fact.name} className="flex min-w-0 gap-3">
            <fact.icon className="mt-0.5 size-5 shrink-0 text-primary" />
            <div className="min-w-0">
              <dt className="text-sm text-muted-foreground">{fact.name}</dt>
              <dd className="font-medium wrap-anywhere">{fact.value}</dd>
            </div>
          </div>
        ))}
      </dl>

      <div className="mt-5 flex gap-3">
        {/* On phones this button is in the bar at the bottom (BuyBar) */}
        <BuyButton listing={listing} className="flex-1 max-lg:hidden" />
        <SaveButton listing={listing} className="size-13 shrink-0 rounded-lg border" />
        <Button
          variant="outline"
          onClick={share}
          aria-label="Share this listing"
          className="size-13 shrink-0 bg-card"
        >
          <Share2 className="size-5" />
        </Button>
      </div>
      <p className="mt-4 flex gap-2.5 text-muted-foreground">
        <ShieldCheck className="mt-0.5 size-5 shrink-0 text-success" />
        Only pay here on Bechedaw. Never send money to a seller yourself.
      </p>
    </div>
  );
}
