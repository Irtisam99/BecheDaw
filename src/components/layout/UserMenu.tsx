"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { User } from "@/lib/auth";
import { authClient } from "@/lib/auth-client";
import { getAuthError } from "@/lib/auth-errors";
import { getUserMenuLinks } from "@/lib/links";

// The profile photo in the navbar, and the menu it opens
export default function UserMenu({ user }: { user: User }) {
  const router = useRouter();

  const handleLogout = async () => {
    const { error } = await authClient.signOut();
    if (error) {
      toast.error(getAuthError(error));
      return;
    }

    toast.success("You are logged out");
    router.push("/");
    router.refresh(); // forget pages that were made for this user
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Open your account menu"
        className="grid size-11 cursor-pointer place-items-center rounded-full outline-ring focus-visible:outline-2"
      >
        <Avatar size="lg">
          {/* Google blocks its photos if we tell it which site is asking */}
          <AvatarImage
            src={user.image ?? undefined}
            alt=""
            referrerPolicy="no-referrer"
          />
          <AvatarFallback className="bg-marigold text-base font-semibold text-marigold-foreground">
            {user.name.charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={8} className="w-64 p-2">
        <div className="px-3 py-2">
          <p className="truncate font-semibold">{user.name}</p>
          <p className="truncate text-sm text-muted-foreground">{user.email}</p>
          {user.sellerStatus === "pending" && (
            <p className="tag-left mt-2 w-fit bg-marigold py-1 pr-3 pl-5 text-sm font-medium text-marigold-foreground [--tag-point:10px]">
              Waiting for approval
            </p>
          )}
        </div>
        <DropdownMenuSeparator />

        {getUserMenuLinks(user.role).map((link) => (
          <DropdownMenuItem
            key={link.href}
            render={<Link href={link.href} />}
            className="cursor-pointer px-3 py-2.5 text-base"
          >
            {link.name}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />

        <DropdownMenuItem
          variant="destructive"
          onClick={handleLogout}
          className="cursor-pointer px-3 py-2.5 text-base"
        >
          <LogOut />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
