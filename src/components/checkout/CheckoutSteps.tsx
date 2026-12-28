"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = ["Delivery", "Payment", "Done"];

// Three stops on a string. "place" is the step that is open now: 0, 1 or 2.
export default function CheckoutSteps({ place }: { place: number }) {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute top-4 right-[16.6%] left-[16.6%] h-0.5 bg-border">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: place / 2 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="h-full origin-left bg-primary"
        />
      </div>
      <ol className="relative grid grid-cols-3">
        {steps.map((step, index) => {
          const isDone = index < place || place === 2;
          return (
            <li
              key={step}
              aria-current={index === place ? "step" : undefined}
              className="flex flex-col items-center gap-1.5"
            >
              <span
                className={cn(
                  "grid size-8 place-items-center rounded-full font-semibold transition-colors",
                  isDone && "bg-primary text-primary-foreground",
                  !isDone && index === place && "bg-marigold text-marigold-foreground",
                  !isDone && index > place && "border-2 bg-card text-muted-foreground"
                )}
              >
                {isDone ? <Check className="size-4" /> : index + 1}
              </span>
              <span
                className={cn(
                  "font-medium",
                  index > place && "text-muted-foreground"
                )}
              >
                {step}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
