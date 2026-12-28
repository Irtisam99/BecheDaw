import type { LucideIcon } from "lucide-react";

type ContactLinkProps = {
  icon: LucideIcon;
  href: string;
  children: React.ReactNode;
};

// A phone number or email that you can click
export default function ContactLink({ icon: Icon, href, children }: ContactLinkProps) {
  return (
    <a
      href={href}
      className="flex items-center gap-2.5 underline-offset-4 hover:text-primary hover:underline"
    >
      <Icon className="size-4 shrink-0 text-primary" />
      <span className="min-w-0 wrap-anywhere">{children}</span>
    </a>
  );
}
