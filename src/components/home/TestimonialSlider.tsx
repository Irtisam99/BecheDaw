"use client";

import Reveal from "@/components/shared/Reveal";
import SliderControls from "@/components/shared/SliderControls";
import Stars from "@/components/shared/Stars";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import type { Testimonial } from "@/lib/types";

export default function TestimonialSlider({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  return (
    <Reveal>
      <Carousel
        aria-label="Reviews from buyers"
        opts={{ align: "start", slidesToScroll: "auto" }}
      >
        <CarouselContent>
          {testimonials.map((review) => {
            const name = review.reviewer?.name ?? "A buyer";

            return (
              <CarouselItem
                key={review._id}
                className="basis-[88%] sm:basis-1/2 lg:basis-1/3"
              >
                <figure className="flex h-full flex-col rounded-xl border bg-card p-6">
                  <Stars rating={review.rating} className="size-5" />
                  <blockquote className="mt-4 mb-6 line-clamp-6 font-heading text-2xl leading-snug font-medium">
                    {review.comment}
                  </blockquote>
                  <figcaption className="mt-auto flex items-center gap-3 border-t pt-4">
                    <Avatar size="lg">
                      <AvatarImage
                        src={review.reviewer?.profileImage ?? undefined}
                        alt=""
                        referrerPolicy="no-referrer"
                      />
                      <AvatarFallback className="bg-marigold font-semibold text-marigold-foreground">
                        {name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">{name}</span>
                      {review.listing && (
                        <span className="block truncate text-sm text-muted-foreground">
                          Bought: {review.listing.title}
                        </span>
                      )}
                    </span>
                  </figcaption>
                </figure>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <SliderControls className="mt-6 justify-end" />
      </Carousel>
    </Reveal>
  );
}
