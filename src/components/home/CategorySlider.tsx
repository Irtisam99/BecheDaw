"use client";

import CategoryCard from "@/components/shared/CategoryCard";
import Reveal from "@/components/shared/Reveal";
import SliderControls from "@/components/shared/SliderControls";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import type { CategoryWithCount } from "@/lib/types";

export default function CategorySlider({
  categories,
}: {
  categories: CategoryWithCount[];
}) {
  return (
    <Reveal>
      <Carousel
        aria-label="Popular categories"
        opts={{ align: "start", slidesToScroll: "auto" }}
      >
        <CarouselContent>
          {categories.map((category) => (
            <CarouselItem
              key={category._id}
              className="basis-[62%] sm:basis-1/3 lg:basis-1/4 xl:basis-1/6"
            >
              <CategoryCard
                category={category}
                sizes="(min-width: 1280px) 200px, (min-width: 640px) 33vw, 62vw"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <SliderControls className="mt-6 justify-end" />
      </Carousel>
    </Reveal>
  );
}
