"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, Pause, Play } from "lucide-react";
import StartSellingLink from "@/components/shared/StartSellingLink";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { heroItems } from "./heroItems";
import PhotoStack from "./PhotoStack";

const SECONDS = 4.5; // how long each photo stays

export default function Hero() {
  const [active, setActive] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // It plays by itself, but not for people who asked for less motion.
  // After a click on the pause button, only their choice counts.
  const reduceMotion = useReducedMotion();
  const [choice, setChoice] = useState<"play" | "pause">();
  const isPlaying = choice ? choice === "play" : !reduceMotion;
  const isRunning = isPlaying && !isHovered;

  const show = (index: number) =>
    setActive((index + heroItems.length) % heroItems.length);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setTimeout(
      () => setActive((active + 1) % heroItems.length),
      SECONDS * 1000
    );
    return () => clearTimeout(timer);
  }, [active, isRunning]);

  return (
    <section className="overflow-hidden bg-brand text-brand-foreground">
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 pt-9 pb-12 sm:gap-10 sm:px-6 lg:min-h-[min(44rem,calc(100dvh-8rem))] lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-16">
        <div className="max-lg:order-last">
          {/* Screen readers get one calm sentence, not a changing one. */}
          <h1 className="font-heading text-[min(2.6rem,9.5vw)] leading-[1.15] font-bold sm:text-6xl lg:text-5xl xl:text-7xl xl:leading-[1.12]">
            <span className="sr-only">Give your old things a new address</span>
            <span aria-hidden className="block">
              Give your old
              <span className="relative my-1.5 block h-[1.4em]">
                <AnimatePresence initial={false}>
                  <motion.span
                    key={heroItems[active].word}
                    initial={{ rotate: -24, y: -30, opacity: 0 }}
                    animate={{ rotate: 0, y: 0, opacity: 1 }}
                    exit={{
                      rotate: 16,
                      y: 16,
                      opacity: 0,
                      transition: { duration: 0.18 },
                    }}
                    transition={{ type: "spring", stiffness: 130, damping: 11 }}
                    className="tag-left absolute top-0 left-0 flex h-full origin-[0.6em_50%] items-center bg-marigold pr-[0.4em] pl-[1.1em] whitespace-nowrap text-marigold-foreground [--tag-point:0.5em]"
                  >
                    <span className="absolute left-[0.5em] size-[0.24em] rounded-full bg-brand" />
                    {heroItems[active].word}
                  </motion.span>
                </AnimatePresence>
              </span>
              a new address
            </span>
          </h1>

          <p className="mt-4 max-w-lg sm:mt-6 text-lg text-brand-foreground/85 sm:text-xl">
            Bechedaw is a community marketplace for pre-owned goods. Buy from
            verified sellers near you, or sell what you no longer use.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
            <StartSellingLink />
            <Link
              href="/listings"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-13 border-brand-foreground/40 bg-transparent px-5 text-lg sm:px-7 hover:bg-brand-foreground/10 hover:text-brand-foreground dark:border-brand-foreground/40 dark:bg-transparent dark:hover:bg-brand-foreground/10"
              )}
            >
              Explore Listings
            </Link>
          </div>

          <a
            href="#how-it-works"
            className="group mt-6 inline-flex items-center gap-2 py-2 text-brand-foreground/85 transition-colors hover:text-marigold"
          >
            See how it works
            <ArrowDown className="size-4 transition-transform group-hover:translate-y-1" />
          </a>
        </div>

        <div
          role="group"
          aria-label="Photos of pre-owned goods"
          onPointerEnter={(event) =>
            event.pointerType === "mouse" && setIsHovered(true)
          }
          onPointerLeave={() => setIsHovered(false)}
        >
          <PhotoStack
            active={active}
            onNext={() => show(active + 1)}
            onPrevious={() => show(active - 1)}
          />

          <div className="mt-5 flex items-center justify-center sm:mt-8">
            {heroItems.map((item, index) => (
              <button
                key={item.word}
                type="button"
                aria-label={`Show the ${item.word}`}
                aria-current={index === active}
                onClick={() => show(index)}
                className="group grid h-10 cursor-pointer place-items-center px-1"
              >
                <span
                  className={cn(
                    "block h-2 overflow-hidden rounded-full bg-brand-foreground/35 transition-all duration-300 group-hover:bg-brand-foreground/60",
                    index === active ? "w-10" : "w-2"
                  )}
                >
                  {/* Fills up until the next photo comes */}
                  {index === active && (
                    <motion.span
                      key={`${active} ${isRunning}`}
                      initial={{ scaleX: isRunning ? 0 : 1 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: isRunning ? SECONDS : 0,
                        ease: "linear",
                      }}
                      className="block h-full origin-left bg-marigold"
                    />
                  )}
                </span>
              </button>
            ))}
            <button
              type="button"
              aria-label={isPlaying ? "Pause the photos" : "Play the photos"}
              onClick={() => setChoice(isPlaying ? "pause" : "play")}
              className="ml-2 grid size-10 cursor-pointer place-items-center rounded-full transition-colors hover:bg-brand-foreground/10"
            >
              {isPlaying ? (
                <Pause className="size-4 fill-current" />
              ) : (
                <Play className="size-4 fill-current" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
