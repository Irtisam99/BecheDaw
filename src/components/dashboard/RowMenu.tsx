import { type LucideIcon, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export type RowMenuItem = {
  name: string;
  icon: LucideIcon;
  onClick: () => void;
  isDanger?: boolean;
};

type RowMenuProps = { label: string; items: RowMenuItem[] };

// The "..." button at the end of a table row
export default function RowMenu({ label, items }: RowMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            aria-label={`Actions for ${label}`}
            className="size-10"
          />
        }
      >
        <MoreHorizontal className="size-5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52 p-1.5">
        {items.map((item) => (
          <DropdownMenuItem
            key={item.name}
            variant={item.isDanger ? "destructive" : "default"}
            onClick={item.onClick}
            className="cursor-pointer gap-2.5 px-3 py-2.5 text-base"
          >
            <item.icon />
            {item.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
