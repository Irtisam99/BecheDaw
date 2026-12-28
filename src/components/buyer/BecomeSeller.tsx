"use client";

import { useState } from "react";
import { ErrorMessage } from "@/components/dashboard/Messages";
import StatusScreen from "@/components/dashboard/StatusScreen";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/hooks/useApi";
import { formatDate } from "@/lib/format";
import type { SellerApplication } from "@/lib/types";
import ApplicationForm from "./ApplicationForm";

// Shows the form, or the answer to an application that was sent before.
export default function BecomeSeller() {
  const { data, error, isLoading, reload } =
    useApi<SellerApplication | null>("/seller-applications/mine");
  const [isTryingAgain, setIsTryingAgain] = useState(false);

  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  // "null" means there is no application, so only "undefined" is loading.
  if (data === undefined) {
    return <Skeleton aria-label="Loading" className="h-130" />;
  }

  if (data?.status === "pending") {
    return (
      <StatusScreen
        tag="Waiting"
        title={`We are checking ${data.businessName}`}
        text={`You applied on ${formatDate(data.createdAt)}. An admin reads it, and the answer comes to the bell at the top.`}
      />
    );
  }

  // After an approval the server makes this person a seller. If they became a
  // buyer again later, they can apply again with the form.
  if (data?.status === "rejected" && !isTryingAgain) {
    return (
      <StatusScreen
        tag="Not approved"
        title="Your application was not approved"
        text="Check that your document is easy to read, and tell more about what you want to sell. Then try again."
      >
        <Button
          onClick={() => setIsTryingAgain(true)}
          className="h-12 bg-marigold px-6 text-base text-marigold-foreground hover:bg-marigold/85"
        >
          Apply again
        </Button>
      </StatusScreen>
    );
  }

  return (
    <ApplicationForm
      isBusy={isLoading}
      onSent={() => {
        setIsTryingAgain(false);
        reload();
      }}
    />
  );
}
