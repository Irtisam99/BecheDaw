"use client";

import { motion } from "motion/react";
import { heroItems } from "@/components/home/heroItems";
import Photo from "@/components/shared/Photo";
import Reveal from "@/components/shared/Reveal";

const [bicycle, , sofa, , radio] = heroItems;

// Three photos that fall on the page like prints on a table
const prints = [
  { ...sofa, rotate: -5, className: "top-0 left-0 w-[62%]" },
  { ...bicycle, rotate: 6, className: "top-[14%] right-0 w-[52%]" },
  { ...radio, rotate: -2, className: "bottom-0 left-[16%] w-[56%]" },
];

export default function AboutStory() {
  return (
    // "overflow-x-clip" cuts off the corner of a turned photo on small phones
    <section className="mx-auto grid max-w-7xl items-center gap-12 overflow-x-clip px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:gap-20">
      <Reveal>
        <h2 className="font-heading text-3xl font-bold text-balance sm:text-5xl">
          Good things should not wait in a cupboard
        </h2>
        <div className="mt-6 space-y-4 text-lg text-muted-foreground">
          <p>
            A phone you replaced. A bicycle nobody rides. A table that did not fit
            in the new flat. They still work, and someone nearby is looking for
            exactly that.
          </p>
          <p>
            Selling to a stranger online can feel risky, for both sides. Bechedaw
            makes it simple: we check the sellers, we check the listings, and the
            payment happens here on the website.
          </p>
        </div>
        <p lang="bn" className="mt-6 text-2xl font-semibold text-primary">
          পুরোনো জিনিস, নতুন ঠিকানা
        </p>
      </Reveal>

      <div className="relative mx-auto aspect-square w-full max-w-lg">
        {prints.map((print, index) => (
          <motion.div
            key={print.word}
            initial={{ opacity: 0, y: -60, rotate: print.rotate * 4 }}
            whileInView={{ opacity: 1, y: 0, rotate: print.rotate }}
            whileHover={{ rotate: 0, scale: 1.04, zIndex: 10 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              type: "spring",
              stiffness: 110,
              damping: 13,
              delay: index * 0.15,
            }}
            className={`absolute aspect-4/3 overflow-hidden rounded-xl border-6 border-card shadow-lg ${print.className}`}
          >
            <Photo
              src={print.image}
              alt={print.alt}
              sizes="(min-width: 1024px) 320px, 60vw"
              className={print.position}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
