"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ListingCard from "@/components/listings/ListingCard";
import Reveal from "@/components/shared/Reveal";
import SliderControls from "@/components/shared/SliderControls";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import type { ListingCardData } from "@/lib/types";

export default function ListingSlider({
  listings,
}: {
  listings: ListingCardData[];
}) {
  return (
    <Reveal>
      <Carousel
        aria-label="Featured listings"
        opts={{ align: "start", slidesToScroll: "auto" }}
      >
        <CarouselContent>
          {listings.map((listing) => (
            <CarouselItem
              key={listing._id}
              className="basis-[85%] sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
            >
              <ListingCard listing={listing} />
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/listings"
            className="group flex items-center gap-2 py-2 text-lg font-semibold text-primary"
          >
            See all listings
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <SliderControls />
        </div>
      </Carousel>
    </Reveal>
  );
}
