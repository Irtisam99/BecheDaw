import type { Metadata } from "next";
import { Recycle } from "lucide-react";
import AboutStory from "@/components/about/AboutStory";
import Promises from "@/components/about/Promises";
import TwoSides from "@/components/about/TwoSides";
import SellBanner from "@/components/home/SellBanner";
import PageHeader from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "About us | Bechedaw",
  description: "Why Bechedaw exists, and how we keep buying and selling safe.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        icon={Recycle}
        title="Old things, new homes"
        text="Bechedaw is a marketplace for pre-owned goods in Bangladesh, where people sell to people."
      />
      <AboutStory />
      <Promises />
      <TwoSides />
      <SellBanner />
    </>
  );
}
