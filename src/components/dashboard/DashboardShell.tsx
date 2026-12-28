"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { ArrowUpRight, Menu } from "lucide-react";
import Logo from "@/components/layout/Logo";
import ThemeToggle from "@/components/layout/ThemeToggle";
import UserMenu from "@/components/layout/UserMenu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { User } from "@/lib/auth";
import {
  type DashboardRole,
  getDashboardLinks,
  isOpenLink,
} from "./dashboardLinks";
import NotificationBell from "./NotificationBell";
import SidebarNav from "./SidebarNav";

type DashboardShellProps = {
  role: DashboardRole;
  user: User;
  children: React.ReactNode;
};

// The frame around every dashboard page: sidebar, header and content.
export default function DashboardShell({
  role,
  user,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const links = getDashboardLinks(role, user);
  const currentLink = links.find((link) => isOpenLink(pathname, link.href));

  return (
    <div className="flex min-h-dvh flex-1">
      {/* Sidebar on big screens */}
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col gap-8 overflow-y-auto bg-brand px-4 py-5 text-brand-foreground lg:flex">
        <div className="px-2">
          <Logo />
        </div>
        <SidebarNav links={links} id="desktop" />
        <WebsiteLink />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-18 items-center gap-3 border-b bg-card px-4 sm:px-6">
          {/* The same sidebar, as a panel, on phones and tablets */}
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  aria-label="Open dashboard menu"
                  className="size-11 lg:hidden"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent
              side="left"
              className="w-72! gap-8 bg-brand px-4 py-5 text-brand-foreground"
            >
              <SheetTitle className="sr-only">Dashboard menu</SheetTitle>
              <div className="px-2">
                <Logo />
              </div>
              <SidebarNav
                links={links}
                id="phone"
                onNavigate={() => setIsMenuOpen(false)}
              />
              <WebsiteLink />
            </SheetContent>
          </Sheet>

          <h1 className="truncate font-heading text-2xl font-bold">
            {currentLink?.name ?? "Dashboard"}
          </h1>

          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <NotificationBell key={pathname} />
            <ThemeToggle />
            <UserMenu user={user} />
          </div>
        </header>

        {/* "key" makes the animation run again on every page. The space at the
            bottom is for the round button of the assistant. */}
        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="flex-1 p-4 pb-24 sm:p-6 sm:pb-24"
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
}

function WebsiteLink() {
  return (
    <Link
      href="/"
      className="mt-auto flex h-11 items-center gap-2 px-4 text-brand-foreground/75 transition-colors hover:text-marigold"
    >
      Go to the website
      <ArrowUpRight className="size-4" />
    </Link>
  );
}
