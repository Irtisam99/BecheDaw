import type { Metadata } from "next";
import MessagePage from "@/components/layout/MessagePage";

export const metadata: Metadata = { title: "Page not found | Bechedaw" };

// Next.js shows this page for every address that does not exist.
export default function NotFound() {
  return (
    <MessagePage
      code="404"
      title="This page is not here"
      text="It may have been sold, moved, or never listed."
    />
  );
}
