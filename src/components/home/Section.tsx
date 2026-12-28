import Reveal from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  title: string;
  text: string;
  className?: string;
  children: React.ReactNode;
};

// Gives every homepage section the same width, spacing and heading.
export default function Section({
  id,
  title,
  text,
  className,
  children,
}: SectionProps) {
  return (
    <section id={id} className={cn("py-16 sm:py-24", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mb-10 max-w-3xl">
          <h2 className="font-heading text-3xl font-bold text-balance sm:text-5xl">
            {title}
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">{text}</p>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
