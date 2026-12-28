"use client";

import { useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type CarouselApi, useCarousel } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

// Tells which slide is open, and how many there are.
// useSyncExternalStore is React's way to read a value that lives outside of
// React. Here it lives in Embla, the library behind the shadcn carousel.
export function useSlide(api: CarouselApi) {
  const value = useSyncExternalStore(
    (onChange) => {
      api?.on("select", onChange).on("reInit", onChange);
      return () => {
        api?.off("select", onChange).off("reInit", onChange);
      };
    },
    () =>
      api ? `${api.selectedScrollSnap()}/${api.scrollSnapList().length}` : "0/0",
    () => "0/0"
  );
  const [current, count] = value.split("/").map(Number);
  return { current, count };
}

// Dots and arrows. Put it anywhere inside <Carousel>.
export default function SliderControls({ className }: { className?: string }) {
  const { api, scrollPrev, scrollNext, canScrollPrev, canScrollNext } =
    useCarousel();
  const { current, count } = useSlide(api);

  if (count < 2) return null; // everything fits, nothing to slide

  return (
    <div className={cn("flex items-center gap-4", className)}>
      <div className="flex">
        {Array.from({ length: count }, (_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === current}
            onClick={() => api?.scrollTo(index)}
            className="group grid h-8 cursor-pointer place-items-center px-1"
          >
            <span
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                index === current
                  ? "w-7 bg-primary"
                  : "w-2 bg-muted-foreground/40 group-hover:bg-primary"
              )}
            />
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <Button
          variant="outline"
          aria-label="Previous"
          disabled={!canScrollPrev}
          onClick={scrollPrev}
          className="size-11 bg-card"
        >
          <ChevronLeft className="size-5" />
        </Button>
        <Button
          variant="outline"
          aria-label="Next"
          disabled={!canScrollNext}
          onClick={scrollNext}
          className="size-11 bg-card"
        >
          <ChevronRight className="size-5" />
        </Button>
      </div>
    </div>
  );
}
