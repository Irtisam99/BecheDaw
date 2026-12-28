"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Maximize2 } from "lucide-react";
import Photo from "@/components/shared/Photo";
import SliderControls, { useSlide } from "@/components/shared/SliderControls";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type GalleryProps = { images: string[]; title: string; isSold: boolean };

// The photos of one listing. Click a photo to see it big.
export default function Gallery({ images, title, isSold }: GalleryProps) {
  const [api, setApi] = useState<CarouselApi>();
  const { current } = useSlide(api);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-w-0">
      <div className="relative overflow-hidden rounded-xl border bg-card">
        <Carousel setApi={setApi} aria-label={`Photos of ${title}`}>
          <CarouselContent className="ml-0">
            {images.map((image, index) => (
              <CarouselItem key={image} className="pl-0">
                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  aria-label={`Open photo ${index + 1} of ${images.length}`}
                  className="group relative block aspect-4/3 w-full cursor-zoom-in outline-offset-[-4px] outline-marigold focus-visible:outline-3"
                >
                  <Photo
                    src={image}
                    alt={`${title}, photo ${index + 1}`}
                    sizes="(min-width: 1024px) 700px, 100vw"
                    isFirst={index === 0}
                  />
                </button>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        <span className="pointer-events-none absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-card">
          <Maximize2 className="size-5" />
        </span>

        {/* The stamp falls on the photo when the item is gone */}
        {isSold && (
          <div className="pointer-events-none absolute inset-0 grid place-items-center bg-black/40">
            <motion.p
              initial={{ scale: 2.4, rotate: -24, opacity: 0 }}
              animate={{ scale: 1, rotate: -12, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.3 }}
              className="rounded-lg bg-marigold px-8 py-2 font-heading text-5xl font-bold text-marigold-foreground sm:text-6xl"
            >
              Sold
            </motion.p>
          </div>
        )}
      </div>

      {images.length > 1 && (
        <ul className="mt-3 flex gap-3 overflow-x-auto p-1">
          {images.map((image, index) => (
            <li key={image} className="shrink-0">
              <button
                type="button"
                onClick={() => api?.scrollTo(index)}
                aria-label={`Show photo ${index + 1}`}
                aria-current={index === current}
                className="relative block size-20 cursor-pointer rounded-lg outline-ring focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span className="absolute inset-0 overflow-hidden rounded-lg">
                  <Photo
                    src={image}
                    alt=""
                    sizes="80px"
                    className={cn(
                      "transition-opacity",
                      index !== current && "opacity-60 hover:opacity-100"
                    )}
                  />
                </span>
                {/* One frame that slides to the open photo */}
                {index === current && (
                  <motion.span
                    layoutId="open photo"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute -inset-1 rounded-xl border-3 border-marigold"
                  />
                )}
              </button>
            </li>
          ))}
        </ul>
      )}

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-[calc(100%-1rem)]! p-4 text-base sm:p-6 lg:max-w-5xl!">
          <DialogTitle className="line-clamp-1 pr-8 text-lg font-bold">
            {title}
          </DialogTitle>
          <Carousel
            opts={{ startIndex: current }}
            aria-label={`Big photos of ${title}`}
            className="min-w-0"
          >
            <CarouselContent>
              {images.map((image, index) => (
                <CarouselItem key={image}>
                  <div className="relative h-[68dvh] overflow-hidden rounded-lg">
                    <Photo
                      src={image}
                      alt={`${title}, photo ${index + 1}`}
                      sizes="100vw"
                      className="object-contain"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <SliderControls className="mt-4 justify-center" />
          </Carousel>
        </DialogContent>
      </Dialog>
    </div>
  );
}
