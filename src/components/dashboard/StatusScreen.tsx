"use client";

import HangingTag from "@/components/auth/HangingTag";

type StatusScreenProps = {
  tag: string; // the word on the price tag, like "Waiting"
  title: string;
  text: string;
  children?: React.ReactNode; // a button under the text
};

// Fills a dashboard page with one answer, like "You are not approved yet".
export default function StatusScreen({
  tag,
  title,
  text,
  children,
}: StatusScreenProps) {
  return (
    <section className="flex flex-col items-center rounded-xl bg-brand px-6 pb-14 text-center text-brand-foreground">
      <HangingTag stringClass="h-24 sm:h-32" className="w-52 bg-marigold pb-8">
        <p className="font-heading text-3xl font-bold">{tag}</p>
      </HangingTag>
      <h2 className="mt-9 font-heading text-3xl font-bold text-balance">
        {title}
      </h2>
      <p className="mt-3 max-w-lg text-lg text-brand-foreground/80">{text}</p>
      {children && <div className="mt-8">{children}</div>}
    </section>
  );
}
