"use client";

import { motion } from "motion/react";
import { Bell } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { Notification } from "@/lib/types";
import { cn } from "@/lib/utils";

type Notifications = { items: Notification[]; unread: number };

// The bell in the header. It rings once when there is something new.
export default function NotificationBell() {
  const { data, reload } = useApi<Notifications>("/notifications");
  const unread = data?.unread ?? 0;

  // Opening shows the new messages. After closing, they count as read.
  const handleOpenChange = (isOpen: boolean) => {
    if (isOpen || unread === 0) return;
    api("/notifications/read", { method: "PATCH" }).then(reload, () => {});
  };

  return (
    <DropdownMenu onOpenChange={handleOpenChange}>
      <DropdownMenuTrigger
        aria-label={`Notifications, ${unread} new`}
        className="relative grid size-11 cursor-pointer place-items-center rounded-lg outline-ring transition-colors hover:bg-muted focus-visible:outline-2"
      >
        <motion.span
          key={unread > 0 ? "new" : "quiet"}
          animate={unread > 0 ? { rotate: [0, 16, -14, 10, -6, 0] } : undefined}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="origin-top"
        >
          <Bell className="size-5" />
        </motion.span>
        {unread > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-1 right-1 grid h-5 min-w-5 place-items-center rounded-full bg-marigold px-1 text-xs font-bold text-marigold-foreground"
          >
            {unread > 9 ? "9+" : unread}
          </motion.span>
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-80 max-w-[calc(100vw-2rem)] p-2"
      >
        <h2 className="px-3 py-2 font-heading text-lg font-bold">Notifications</h2>
        {!data?.items.length && (
          <p className="px-3 pb-4 text-muted-foreground">Nothing new for you.</p>
        )}
        <ul className="max-h-96 overflow-y-auto">
          {data?.items.map((item) => (
            <li key={item._id} className="flex gap-3 rounded-lg px-3 py-2.5">
              <span
                className={cn(
                  "mt-2 size-2 shrink-0 rounded-full",
                  item.isRead ? "bg-border" : "bg-marigold"
                )}
              />
              <div>
                <p className={cn(!item.isRead && "font-medium")}>{item.message}</p>
                <p className="text-sm text-muted-foreground">
                  {formatDate(item.createdAt)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
