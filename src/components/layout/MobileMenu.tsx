"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { getSellHref, isActiveLink, navLinks } from "@/lib/links";
import { cn } from "@/lib/utils";

type MobileMenuProps = { role?: string | null }; // empty for visitors

// The hamburger button and the panel it opens (phones and tablets)
export default function MobileMenu({ role }: MobileMenuProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger
        render={
          <Button
            variant="outline"
            aria-label="Open menu"
            className="size-11 lg:hidden"
          />
        }
      >
        <Menu className="size-5" />
      </SheetTrigger>

      <SheetContent>
        <SheetHeader>
          <SheetTitle className="text-lg">Menu</SheetTitle>
        </SheetHeader>

        <nav aria-label="Mobile" className="flex flex-col gap-1 px-4">
          {navLinks.map((link) => {
            const active = isActiveLink(pathname, link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-lg px-4 py-3 text-base font-medium hover:bg-muted",
                  active &&
                    "bg-marigold text-marigold-foreground hover:bg-marigold"
                )}
              >
                {link.name}
              </Link>
            );
          })}
          <Link
            href={getSellHref(role)}
            onClick={closeMenu}
            className="rounded-lg px-4 py-3 text-base font-semibold text-primary hover:bg-muted"
          >
            Start selling
          </Link>
        </nav>

        {/* Logged in people use the menu under their photo instead */}
        {!role && (
          <div className="mt-auto grid gap-2 p-4">
            <Link
              href="/login"
              onClick={closeMenu}
              className={cn(buttonVariants({ variant: "outline" }), "h-11 text-base")}
            >
              Login
            </Link>
            <Link
              href="/register"
              onClick={closeMenu}
              className={cn(buttonVariants(), "h-11 text-base")}
            >
              Register
            </Link>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
