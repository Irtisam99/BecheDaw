"use client";

import { useRef } from "react";
import { type MotionValue, motion, useScroll, useTransform } from "motion/react";
import Photo from "@/components/shared/Photo";
import Reveal from "@/components/shared/Reveal";
import StartSellingLink from "@/components/shared/StartSellingLink";
import { heroItems } from "./heroItems";

const [bicycle, camera, sofa, sewingMachine, radio] = heroItems;

export default function SellBanner() {
  const ref = useRef<HTMLDivElement>(null);

  // The two photo columns move against each other while you scroll.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const up = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const down = useTransform(scrollYProgress, [0, 1], ["-22%", "0%"]);

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
      <Reveal>
        <div
          ref={ref}
          className="grid overflow-hidden rounded-2xl bg-secondary lg:grid-cols-[1.1fr_1fr]"
        >
          <div className="flex flex-col items-start justify-center p-6 py-12 sm:p-12 lg:py-24">
            <h2 className="font-heading text-3xl font-bold text-balance sm:text-5xl">
              Someone is looking for the thing you stopped using
            </h2>
            <p className="mt-4 mb-8 max-w-md text-lg text-muted-foreground">
              Take a few photos and set your price. We check your listing, and
              then buyers can find it.
            </p>
            <StartSellingLink />
          </div>

          <div aria-hidden className="relative h-72 overflow-hidden lg:h-auto">
            <div className="absolute inset-x-3 top-0 grid grid-cols-2 gap-3 lg:right-6">
              <PhotoColumn y={up} photos={[bicycle, sewingMachine, camera]} />
              <PhotoColumn y={down} photos={[radio, sofa, bicycle]} />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

type PhotoColumnProps = { y: MotionValue<string>; photos: typeof heroItems };

function PhotoColumn({ y, photos }: PhotoColumnProps) {
  return (
    <motion.div style={{ y }} className="flex h-fit flex-col gap-3">
      {photos.map((item) => (
        <div
          key={item.word}
          className="relative aspect-4/5 overflow-hidden rounded-xl"
        >
          <Photo src={item.image} alt="" sizes="(min-width: 1024px) 280px, 45vw" />
        </div>
      ))}
    </motion.div>
  );
}
