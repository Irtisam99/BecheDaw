import { Armchair, Bike, Smartphone } from "lucide-react";
import HangingTag from "./HangingTag";

// Example items, only for decoration
const items = [
  { icon: Smartphone, price: "৳18,500", string: "h-[24vh]", color: "bg-white" },
  { icon: Bike, price: "৳9,000", string: "h-[36vh]", color: "bg-marigold" },
  { icon: Armchair, price: "৳3,200", string: "h-[18vh]", color: "bg-white" },
];

export default function LoginPanel() {
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 flex items-start justify-center gap-5 xl:gap-10"
      >
        {items.map((item) => (
          <HangingTag
            key={item.price}
            stringClass={item.string}
            className={`w-32 ${item.color}`}
          >
            <item.icon className="mx-auto size-10" strokeWidth={1.5} />
            <p className="mt-3 font-heading text-xl font-bold">{item.price}</p>
          </HangingTag>
        ))}
      </div>

      <p
        lang="bn"
        className="text-4xl leading-tight font-semibold text-marigold xl:text-5xl xl:leading-tight"
      >
        পুরোনো জিনিস, <br /> নতুন ঠিকানা
      </p>
      <p className="mt-3 text-lg text-brand-foreground/80">
        Old things, new homes.
      </p>
    </>
  );
}
