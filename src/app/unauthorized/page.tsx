import type { Metadata } from "next";
import MessagePage from "@/components/layout/MessagePage";

export const metadata: Metadata = { title: "No access | Bechedaw" };

export default function UnauthorizedPage() {
  return (
    <MessagePage
      code="403"
      title="This page is not for your account"
      text="Log in with an account that has access, or go back to the homepage."
    />
  );
}
