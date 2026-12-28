"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Section from "@/components/home/Section";
import { cn } from "@/lib/utils";

const sides = [
  {
    name: "I want to buy",
    steps: [
      { title: "Find it", text: "Search, or filter by category, price, condition and place." },
      { title: "Pay for it", text: "Tell us where it should go, and pay online. The item is yours at once." },
      { title: "Follow it", text: "See in your orders when the seller sends it, and say when it arrives." },
    ],
  },
  {
    name: "I want to sell",
    steps: [
      { title: "Get approved", text: "Apply with a name for your shop and a photo of your NID or trade license." },
      { title: "Add your item", text: "Take up to 5 photos, choose a price, and wait for our check." },
      { title: "Send it", text: "The bell tells you when someone paid. Pack the item and mark it as shipped." },
    ],
  },
];

// Two tabs: the same website, seen by a buyer and by a seller
export default function TwoSides() {
  const [open, setOpen] = useState(0);

  return (
    <Section title="One website, two sides" text="Which one are you today?">
      <div className="inline-flex rounded-xl border bg-card p-1.5">
        {sides.map((side, index) => (
          <button
            key={side.name}
            type="button"
            aria-pressed={index === open}
            onClick={() => setOpen(index)}
            className={cn(
              "relative h-12 cursor-pointer rounded-lg px-4 font-semibold outline-ring transition-colors focus-visible:outline-2 sm:px-7 sm:text-lg",
              index === open && "text-primary-foreground"
            )}
          >
            {index === open && (
              <motion.span
                layoutId="open side"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-lg bg-primary"
              />
            )}
            <span className="relative">{side.name}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.ol
          key={open}
          initial={{ opacity: 0, x: open ? 40 : -40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: open ? 40 : -40 }}
          transition={{ duration: 0.2 }}
          className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-3"
        >
          {sides[open].steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-primary pt-5">
              <span className="font-heading text-5xl font-bold text-primary">
                {index + 1}
              </span>
              <h3 className="mt-3 font-heading text-2xl font-bold">{step.title}</h3>
              <p className="mt-2 text-lg text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </motion.ol>
      </AnimatePresence>
    </Section>
  );
}
