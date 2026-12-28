import Link from "next/link";
import { usePathname } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Visitors see this instead of the chat. After the login they come back to
// the page they were on.
export default function ChatLogin({ onLeave }: { onLeave: () => void }) {
  const next = encodeURIComponent(usePathname());

  return (
    <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
      <p className="font-heading text-2xl font-bold">Log in to start a chat</p>
      <p className="mt-2 mb-6 text-muted-foreground">
        Tell me what you need and your budget. I look through the items that are
        for sale right now.
      </p>
      <Link
        href={`/login?next=${next}`}
        onClick={onLeave}
        className={cn(buttonVariants(), "h-11 w-full text-base")}
      >
        Login
      </Link>
      <Link
        href={`/register?next=${next}`}
        onClick={onLeave}
        className={cn(buttonVariants({ variant: "outline" }), "mt-3 h-11 w-full text-base")}
      >
        Create an account
      </Link>
    </div>
  );
}
