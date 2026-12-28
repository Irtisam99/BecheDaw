import { cn } from "@/lib/utils";

const styles = {
  waiting: "bg-marigold text-marigold-foreground",
  good: "bg-success/15 text-success",
  bad: "bg-destructive/12 text-destructive",
  normal: "bg-muted text-foreground",
};

// Which color each status gets
const statusStyles: Record<string, keyof typeof styles> = {
  pending: "waiting",
  requested: "waiting",
  active: "good",
  approved: "good",
  paid: "good",
  delivered: "good",
  rejected: "bad",
  suspended: "bad",
  banned: "bad",
  failed: "bad",
  cancelled: "bad",
};

// A small price tag that shows a status, like "Pending"
export default function StatusTag({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "tag-left inline-block py-1 pr-3 pl-5 text-sm font-medium whitespace-nowrap capitalize [--tag-point:10px]",
        styles[statusStyles[status] ?? "normal"]
      )}
    >
      {status}
    </span>
  );
}
