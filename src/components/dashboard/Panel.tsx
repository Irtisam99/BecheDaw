import { cn } from "@/lib/utils";

type PanelProps = {
  title: string;
  className?: string;
  action?: React.ReactNode; // a link on the right side of the title
  children: React.ReactNode;
};

// A white box with a title
export default function Panel({
  title,
  className,
  action,
  children,
}: PanelProps) {
  return (
    <section className={cn("min-w-0 rounded-xl border bg-card p-5", className)}>
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-heading text-xl font-bold">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
