"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { PackageCheck, ShieldCheck, Tags, UserPlus } from "lucide-react";
import { cn } from "@/lib/utils";
import Section from "./Section";

const steps = [
  {
    icon: UserPlus,
    title: "Create your account",
    text: "Join as a buyer or as a seller. It takes a minute.",
    drop: "lg:mt-14", // how far the tag hangs down on the string
  },
  {
    icon: Tags,
    title: "List or browse",
    text: "Put your product up for sale, or look for one near you.",
    drop: "lg:mt-20",
  },
  {
    icon: ShieldCheck,
    title: "Pay securely",
    text: "Complete the payment online. No cash, no risky transfers.",
    drop: "lg:mt-20",
  },
  {
    icon: PackageCheck,
    title: "Receive and review",
    text: "Get your product, then tell others how it went.",
    drop: "lg:mt-14",
  },
];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);

  // 0 when the string comes into view, 1 when all four tags are on the screen
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.95"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <Section
      id="how-it-works"
      title="How Bechedaw.com works"
      text="Four steps, for buyers and for sellers."
      className="overflow-hidden bg-secondary"
    >
      <div ref={ref} className="relative">
        {/* Big screens: the string hangs from left to right */}
        <svg
          aria-hidden
          viewBox="0 0 1200 140"
          preserveAspectRatio="none"
          className="absolute top-0 -left-[5%] hidden h-[140px] w-[110%] fill-none stroke-primary/60 lg:block"
        >
          <motion.path
            d="M0 10 Q600 130 1200 10"
            strokeWidth={2}
            style={{ pathLength: progress }}
          />
        </svg>
        {/* Small screens: the string goes from top to bottom */}
        <motion.span
          aria-hidden
          style={{ scaleY: progress }}
          className="absolute inset-y-0 left-7 z-10 w-0.5 origin-top bg-primary/60 lg:hidden"
        />

        <ol className="grid gap-4 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, index) => (
            <motion.li
              key={step.title}
              initial={{ rotate: index % 2 ? -9 : 9, opacity: 0 }}
              whileInView={{ rotate: 0, opacity: 1 }}
              whileHover={{ rotate: index % 2 ? 2 : -2 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                type: "spring",
                stiffness: 70,
                damping: 6,
                opacity: { duration: 0.2, delay: index * 0.1 },
              }}
              className={cn(
                "relative origin-[1.8rem_50%] lg:origin-[50%_-0.9rem]",
                step.drop
              )}
            >
              {/* Big screens: a short thread ties the tag to the string */}
              <span
                aria-hidden
                className="absolute -top-3.5 left-1/2 z-10 hidden h-10 w-0.5 -translate-x-1/2 bg-primary/60 lg:block"
              />
              <div className="tag-left relative h-full bg-card py-6 pr-6 pl-16 [--tag-point:28px] lg:tag-top lg:px-6 lg:pt-16 lg:pb-8 lg:text-center lg:[--tag-point:44px]">
                {/* The hole that the string goes through */}
                <span className="absolute top-1/2 left-[1.35rem] size-3.5 -translate-y-1/2 rounded-full bg-secondary lg:top-5 lg:left-1/2 lg:-translate-x-1/2 lg:translate-y-0" />

                <div className="flex items-center gap-3 lg:flex-col">
                  <span className="grid size-14 shrink-0 place-items-center rounded-full bg-marigold text-marigold-foreground">
                    <step.icon className="size-7" />
                  </span>
                  <h3 className="font-heading text-xl font-bold lg:mt-2">
                    {index + 1}. {step.title}
                  </h3>
                </div>
                <p className="mt-2 text-muted-foreground">{step.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
