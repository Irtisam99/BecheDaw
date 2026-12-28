import { Suspense } from "react";
import FeaturedListings, {
  FeaturedSkeleton,
} from "@/components/home/FeaturedListings";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import PopularCategories, {
  CategoriesSkeleton,
} from "@/components/home/PopularCategories";
import Section from "@/components/home/Section";
import SellBanner from "@/components/home/SellBanner";
import Testimonials from "@/components/home/Testimonials";
import WhyChoose from "@/components/home/WhyChoose";

// <Suspense> shows the "fallback" while a section waits for our server.
// The rest of the page is already there, so nobody sees a blank screen.
export default function Home() {
  return (
    <>
      <Hero />

      <Section
        title="Featured listings"
        text="Good finds, picked by our team."
      >
        <Suspense fallback={<FeaturedSkeleton />}>
          <FeaturedListings />
        </Suspense>
      </Section>

      <HowItWorks />

      <Section
        title="Popular categories"
        text="Start with what most people are looking for."
      >
        <Suspense fallback={<CategoriesSkeleton />}>
          <PopularCategories />
        </Suspense>
      </Section>

      <WhyChoose />

      <Suspense>
        <Testimonials />
      </Suspense>

      <SellBanner />
    </>
  );
}
