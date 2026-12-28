import type { Metadata } from "next";
import { ScrollText } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import TermsContent from "@/components/terms/TermsContent";

export const metadata: Metadata = {
  title: "Terms | Bechedaw",
  description: "The rules for buying and selling on Bechedaw.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        icon={ScrollText}
        title="Terms of use"
        text="The rules for everyone who buys or sells here, in plain words."
      />
      <TermsContent />
    </>
  );
}
