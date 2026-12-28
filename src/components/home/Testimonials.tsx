import { getPublicData } from "@/lib/public-api";
import type { Testimonial } from "@/lib/types";
import Section from "./Section";
import TestimonialSlider from "./TestimonialSlider";

// Shows real reviews only. Without good reviews, the section is not there.
export default async function Testimonials() {
  const testimonials = await getPublicData<Testimonial[]>(
    "/reviews/testimonials"
  );
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <Section
      title="What buyers say"
      text="Written by people who bought something here."
      className="pt-0 sm:pt-0"
    >
      <TestimonialSlider testimonials={testimonials} />
    </Section>
  );
}
