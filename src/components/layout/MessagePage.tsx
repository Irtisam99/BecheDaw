import Link from "next/link";
import HangingTag from "@/components/auth/HangingTag";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import MotionProvider from "./MotionProvider";

type MessagePageProps = {
  code: string; // the big text on the tag, like "404"
  title: string;
  text: string;
};

// A full page with one message. Used for "not found" and "no access".
export default function MessagePage({ code, title, text }: MessagePageProps) {
  return (
    <MotionProvider>
      <main className="flex flex-1 flex-col items-center bg-brand px-6 pb-16 text-center text-brand-foreground">
        <HangingTag stringClass="h-28 sm:h-36" className="w-52 bg-marigold pb-9">
          <p className="font-heading text-6xl font-bold">{code}</p>
        </HangingTag>

        <h1 className="mt-10 font-heading text-3xl font-bold text-balance sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-md text-lg text-brand-foreground/80">{text}</p>
        <Link
          href="/"
          className={cn(
            buttonVariants(),
            "mt-8 h-12 bg-marigold px-6 text-base text-marigold-foreground hover:bg-marigold/85"
          )}
        >
          Go to the homepage
        </Link>
      </main>
    </MotionProvider>
  );
}
