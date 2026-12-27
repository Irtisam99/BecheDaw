import Image from "next/image";
import { UserRound } from "lucide-react";
import HangingTag from "./HangingTag";
import type { Role } from "./RoleSelect";

const text = {
  user: {
    role: "Buyer",
    title: "Good things, fair prices.",
    line: "Buy pre-owned goods, save your favorites and track your orders.",
  },
  seller: {
    role: "Seller",
    title: "Sell what you don’t use.",
    line: "List your items once an admin approves your seller account.",
  },
};

type RegisterPanelProps = { name: string; photoPreview: string; role: Role };

// Your own member tag. It fills in while you type.
export default function RegisterPanel({
  name,
  photoPreview,
  role,
}: RegisterPanelProps) {
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 flex justify-center"
      >
        {/* A new "key" makes the tag swing again when the role changes */}
        <HangingTag
          key={role}
          stringClass="h-[20vh]"
          className="w-64 bg-marigold pb-8"
        >
          <span className="relative mx-auto grid size-24 place-items-center overflow-hidden rounded-full bg-white">
            {photoPreview ? (
              <Image
                src={photoPreview}
                alt=""
                fill
                unoptimized
                className="object-cover"
              />
            ) : (
              <UserRound className="size-10" strokeWidth={1.5} />
            )}
          </span>
          <p className="mt-4 truncate font-heading text-2xl font-bold">
            {name.trim() || "Your name"}
          </p>
          <p className="mt-1 font-medium">{text[role].role}</p>
        </HangingTag>
      </div>

      <p className="font-heading text-3xl font-bold xl:text-4xl">
        {text[role].title}
      </p>
      <p className="mt-3 max-w-md text-lg text-brand-foreground/80">
        {text[role].line}
      </p>
    </>
  );
}
