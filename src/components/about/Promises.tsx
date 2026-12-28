import { BadgeCheck, CreditCard, MessageSquareText, SearchCheck } from "lucide-react";
import Section from "@/components/home/Section";
import Reveal from "@/components/shared/Reveal";

const promises = [
  {
    icon: BadgeCheck,
    title: "We know who sells",
    text: "An admin looks at every seller before they can sell. A seller who breaks the rules is stopped.",
  },
  {
    icon: SearchCheck,
    title: "We look at every listing",
    text: "New listings are not online at once. We read the text and see the photos first.",
  },
  {
    icon: CreditCard,
    title: "You pay on the website",
    text: "SSLCommerz handles the payment. If something goes wrong, you can ask for a refund in your order.",
  },
  {
    icon: MessageSquareText,
    title: "Reviews come from buyers",
    text: "Only a person who bought the item and received it can write a review about the seller.",
  },
];

export default function Promises() {
  return (
    <Section
      title="What we do for you"
      text="Four things that make second hand feel safe."
      className="bg-secondary"
    >
      <ul className="grid gap-5 sm:grid-cols-2">
        {promises.map((promise) => (
          <li key={promise.title}>
            <Reveal className="group flex h-full gap-5 rounded-xl bg-card p-6 sm:p-8">
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-marigold text-marigold-foreground transition-transform duration-300 group-hover:-rotate-12">
                <promise.icon className="size-7" />
              </span>
              <div>
                <h3 className="font-heading text-xl font-bold sm:text-2xl">
                  {promise.title}
                </h3>
                <p className="mt-2 text-lg text-muted-foreground">{promise.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
