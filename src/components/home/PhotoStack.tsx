"use client";

import { motion } from "motion/react";
import Photo from "@/components/shared/Photo";
import { cn } from "@/lib/utils";
import { heroItems } from "./heroItems";

const count = heroItems.length;

// Where a photo lies. Place 0 is on top, 1 and 2 look out behind it.
// The last place is for the photo that was just thrown to the left.
const getPlace = (place: number) => {
  if (place === 0) return { x: "0%", y: "0%", rotate: -2, scale: 1, opacity: 1 };
  if (place === 1) return { x: "7%", y: "-3%", rotate: 4, scale: 0.96, opacity: 1 };
  if (place === 2) return { x: "13%", y: "-5%", rotate: 9, scale: 0.92, opacity: 1 };
  if (place === count - 1) {
    return { x: "-70%", y: "6%", rotate: -22, scale: 0.95, opacity: 0 };
  }
  return { x: "13%", y: "-5%", rotate: 9, scale: 0.88, opacity: 0 };
};

type PhotoStackProps = {
  active: number;
  onNext: () => void;
  onPrevious: () => void;
};

// A pile of printed photos. You can also throw the top one away by dragging.
export default function PhotoStack({
  active,
  onNext,
  onPrevious,
}: PhotoStackProps) {
  return (
    <div className="relative mx-auto aspect-5/4 w-[68%] max-w-md sm:w-full lg:aspect-4/5 lg:max-h-[34rem]">
      {heroItems.map((item, index) => {
        const place = (index - active + count) % count;
        const isTop = place === 0;

        return (
          <motion.div
            key={item.word}
            aria-hidden={!isTop}
            initial={{ x: "0%", y: "0%", rotate: 0 }}
            animate={getPlace(place)}
            transition={{ type: "spring", stiffness: 110, damping: 18 }}
            drag={isTop ? "x" : false}
            dragSnapToOrigin
            onDragEnd={(_, info) => {
              if (info.offset.x < -70) onNext();
              if (info.offset.x > 70) onPrevious();
            }}
            style={{ zIndex: place === count - 1 ? count + 1 : count - place }}
            className="absolute inset-0 cursor-grab overflow-hidden rounded-2xl border-8 border-white bg-white shadow-xl active:cursor-grabbing"
          >
            <Photo
              src={item.image}
              alt={item.alt}
              sizes="(min-width: 640px) 448px, 68vw"
              isFirst={index === 0}
              className={cn("pointer-events-none rounded-lg", item.position)}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
