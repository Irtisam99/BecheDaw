"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { buttonVariants } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import NavLinks from "./NavLinks";
import SearchBar from "./SearchBar";
import ThemeToggle from "./ThemeToggle";
import UserMenu from "./UserMenu";

export default function Navbar() {
  const [showLinks, setShowLinks] = useState(true);
  const { scrollY } = useScroll();
  // "session" is filled when someone is logged in. "isPending" means still checking.
  const { data: session, isPending } = authClient.useSession();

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
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-2 gap-y-3 sm:gap-x-8 px-4 py-3 sm:px-6">
            <div className="text-primary">
              <Logo short={Boolean(session)} />
            </div>

            {/* On mobile the search bar moves to its own row */}
            <div className="order-last w-full lg:order-none lg:w-auto lg:max-w-2xl lg:flex-1">
              <SearchBar />
            </div>

            <div className="flex items-center gap-1 sm:gap-2">
              <ThemeToggle />
              {session && <UserMenu user={session.user} />}
              {!session && (
                // Invisible while checking, so the buttons do not flash
                <div className={cn("hidden gap-2 lg:flex", isPending && "invisible")}>
                  <Link
                    href="/login"
                    className={cn(
                      buttonVariants({ variant: "ghost" }),
                      "h-11 px-5 text-base"
                    )}
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className={cn(buttonVariants(), "h-11 px-5 text-base")}
                  >
                    Register
                  </Link>
                </div>
              )}
              <MobileMenu role={session?.user.role} />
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
          <NavLinks role={session?.user.role} />
        </motion.div>
      </header>

      {/* Keeps the page content below the links row */}
      <div className="hidden h-13 lg:block" />
    </>
  );
}
