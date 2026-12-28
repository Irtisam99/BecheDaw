import type { Metadata } from "next";
import { Mail, MapPin, MessagesSquare, Phone } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import Faq from "@/components/contact/Faq";
import PageHeader from "@/components/layout/PageHeader";
import Reveal from "@/components/shared/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact | Bechedaw",
  description: "Ask us about an order, a payment or selling on Bechedaw.",
};

const details = [
  { icon: Mail, name: "Email", value: site.email },
  { icon: Phone, name: "Phone", value: site.phone },
  { icon: MapPin, name: "Where we are", value: site.place },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        icon={MessagesSquare}
        title="How can we help?"
        text="Write to us about an order, a payment or your shop."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid items-start gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          <div className="min-w-0 rounded-xl border bg-card p-5 sm:p-8">
            <ContactForm />
          </div>

          <ul className="divide-y rounded-xl bg-secondary px-6 lg:sticky lg:top-32">
            {details.map((detail) => (
              <li key={detail.name} className="flex items-center gap-4 py-6">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-marigold text-marigold-foreground">
                  <detail.icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-muted-foreground">{detail.name}</h2>
                  <p className="text-lg font-semibold wrap-anywhere">{detail.value}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <section className="mt-20">
          <Reveal className="mb-8">
            <h2 className="font-heading text-3xl font-bold sm:text-5xl">
              Maybe the answer is here
            </h2>
          </Reveal>
          <Faq />
        </section>
      </div>
    </>
  );
}
