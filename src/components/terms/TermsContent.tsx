"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { termsSections } from "./termsSections";

export default function TermsContent() {
  const ref = useRef<HTMLDivElement>(null);
  const [openId, setOpenId] = useState(termsSections[0].id);

  // Finds the section you are reading. The browser tells us when a section
  // crosses a thin line in the upper part of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find(({ isIntersecting }) => isIntersecting);
        if (entry) setOpenId(entry.target.id);
      },
      { rootMargin: "-25% 0px -74% 0px" }
    );
    ref.current?.querySelectorAll("section").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mx-auto grid max-w-7xl gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[18rem_1fr]">
      <nav
        aria-label="On this page"
        className="sticky top-32 hidden self-start lg:block"
      >
        <ul className="border-l-2">
          {termsSections.map(({ id, title }) => (
            <li key={id} className="relative">
              {/* One line that slides to the open section */}
              {id === openId && (
                <motion.span
                  layoutId="open section"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  className="absolute inset-y-0 -left-0.5 w-1 bg-marigold"
                />
              )}
              <a
                href={`#${id}`}
                aria-current={id === openId ? "location" : undefined}
                className={cn(
                  "block py-2 pl-5 transition-colors hover:text-primary",
                  id === openId
                    ? "font-semibold text-primary"
                    : "text-muted-foreground"
                )}
              >
                {title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div ref={ref} className="max-w-3xl">
        <p className="text-muted-foreground">Last changed on 28 December 2026</p>
        {termsSections.map(({ id, title, points }, index) => (
          <section key={id} id={id} className="pt-10">
            <h2 className="font-heading text-2xl font-bold sm:text-3xl">
              {index + 1}. {title}
            </h2>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-lg marker:text-primary">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
