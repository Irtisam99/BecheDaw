"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BadgeCheck,
  ClipboardCheck,
  LockKeyhole,
  Sparkles,
  Star,
} from "lucide-react";
import Reveal from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";
import {
  AssistantScene,
  ModeratedScene,
  PaymentScene,
  ReviewScene,
  VerifiedScene,
} from "./BenefitScenes";
import Section from "./Section";

const benefits = [
  {
    icon: BadgeCheck,
    title: "Verified Sellers",
    text: "An admin checks every seller before they can sell anything.",
    Scene: VerifiedScene,
  },
  {
    icon: ClipboardCheck,
    title: "Moderated Listings",
    text: "We look at each listing first, so fake ones never reach you.",
    Scene: ModeratedScene,
  },
  {
    icon: LockKeyhole,
    title: "Secure Payments",
    text: "Pay online through a trusted payment company, not by hand.",
    Scene: PaymentScene,
  },
  {
    icon: Star,
    title: "Community Reviews",
    text: "Real buyers rate their sellers after every order.",
    Scene: ReviewScene,
  },
  {
    icon: Sparkles,
    title: "AI Shopping Assistant",
    text: "Say what you need and your budget. It finds listings that fit.",
    Scene: AssistantScene,
  },
];

export default function WhyChoose() {
  const [active, setActive] = useState(0);
  const { Scene, title } = benefits[active];

  return (
    <Section
      title="Why choose Bechedaw.com?"
      text="Buying from a stranger should not feel like a risk."
      className="pt-0 sm:pt-0"
    >
      <Reveal className="grid gap-6 lg:grid-cols-2 lg:gap-12">
        {/* The stage: shows a small moving picture of the chosen benefit */}
        <div className="relative grid h-72 place-items-center overflow-hidden rounded-2xl bg-brand text-brand-foreground lg:order-last lg:h-auto lg:min-h-112">
          <AnimatePresence mode="wait">
            <motion.div
              key={title}
              aria-hidden
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.2 }}
              className="max-sm:scale-90 xl:scale-125"
            >
              <Scene />
            </motion.div>
          </AnimatePresence>
        </div>

        <ul className="flex flex-col justify-center gap-1">
          {benefits.map((benefit, index) => {
            const isOpen = index === active;

            return (
              <li key={benefit.title}>
                <button
                  type="button"
                  aria-pressed={isOpen}
                  onClick={() => setActive(index)}
                  className="relative flex w-full cursor-pointer gap-4 rounded-xl p-4 text-left outline-ring focus-visible:outline-2"
                >
                  {isOpen && (
                    <motion.span
                      layoutId="benefit-background"
                      className="absolute inset-0 rounded-xl bg-secondary"
                      transition={{ type: "spring", stiffness: 350, damping: 34 }}
                    />
                  )}
                  <span
                    className={cn(
                      "relative grid size-12 shrink-0 place-items-center rounded-full transition-colors duration-300",
                      isOpen
                        ? "bg-marigold text-marigold-foreground"
                        : "bg-secondary text-primary"
                    )}
                  >
                    <benefit.icon className="size-6" />
                  </span>
                  <span className="relative">
                    <span className="block font-heading text-xl font-bold">
                      {benefit.title}
                    </span>
                    <span className="mt-0.5 block text-muted-foreground">
                      {benefit.text}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </Section>
  );
}
