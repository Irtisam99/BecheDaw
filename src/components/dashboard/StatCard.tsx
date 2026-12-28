import type { LucideIcon } from "lucide-react";
import CountUp from "./CountUp";

type StatCardProps = {
  icon: LucideIcon;
  name: string;
  value: number;
  detail: React.ReactNode;
};

// One number with a name, like "Orders 27"
export default function StatCard({ icon: Icon, name, value, detail }: StatCardProps) {
  return (
    <div className="flex flex-col rounded-xl border bg-card p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-muted-foreground">{name}</h2>
        <Icon className="size-5 text-primary" />
      </div>
      <p className="mt-2 font-heading text-4xl font-bold">
        <CountUp value={value} />
      </p>
      <div className="mt-auto pt-2 text-sm text-muted-foreground">{detail}</div>
    </div>
  );
}
