"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import NavLinks from "./NavLinks";
import SearchBar from "./SearchBar";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [showLinks, setShowLinks] = useState(true);
  const { scrollY } = useScroll();

  // Hide the links when scrolling down, show them when scrolling up.
  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    setShowLinks(current < 100 || current < previous);
  });

  return (
    <>
      <header className="sticky top-0 z-40">
        {/* Top row: always visible */}
        <div
          className={cn(
            "relative z-10 border-b bg-card transition-colors",
            showLinks && "lg:border-transparent"
          )}
        >
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-3 sm:px-6">
            <div className="text-primary">
              <Logo />
            </div>

            {/* On mobile the search bar moves to its own row */}
            <div className="order-last w-full lg:order-none lg:w-auto lg:max-w-2xl lg:flex-1">
              <SearchBar />
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Link
                href="/login"
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  "hidden h-11 px-5 text-base lg:flex"
                )}
              >
                Login
              </Link>
              <Link
                href="/register"
                className={cn(
                  buttonVariants(),
                  "hidden h-11 px-5 text-base lg:flex"
                )}
              >
                Register
              </Link>
              <MobileMenu />
            </div>
          </div>
        </div>

        {/* Links row: slides up behind the top row */}
        <motion.div
          animate={{ y: showLinks ? "0%" : "-100%" }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          onFocus={() => setShowLinks(true)}
          className="absolute inset-x-0 top-full hidden border-b bg-card lg:block"
        >
          <NavLinks />
        </motion.div>
      </header>

      {/* Keeps the page content below the links row */}
      <div className="hidden h-13 lg:block" />
    </>
  );
}
