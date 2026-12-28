import type { LucideIcon } from "lucide-react";
import HangingTag from "@/components/auth/HangingTag";

type PageHeaderProps = { title: string; text: string; icon: LucideIcon };

// The purple top of the information pages, with a tag that swings into place
export default function PageHeader({ title, text, icon: Icon }: PageHeaderProps) {
  return (
    <header className="overflow-hidden bg-brand text-brand-foreground">
      <div className="mx-auto flex max-w-7xl items-start justify-between gap-10 px-4 sm:px-6">
        <div className="py-14 sm:py-20">
          <h1 className="font-heading text-4xl font-bold text-balance sm:text-6xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-brand-foreground/80 sm:text-xl">
            {text}
          </p>
        </div>
        <div aria-hidden className="mr-6 hidden shrink-0 md:block lg:mr-16">
          <HangingTag stringClass="h-24" className="w-36 bg-marigold pb-7">
            <Icon className="mx-auto size-14" strokeWidth={1.5} />
          </HangingTag>
        </div>
      </div>
    </header>
  );
}
