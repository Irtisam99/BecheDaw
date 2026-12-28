"use client";

import { useRouter } from "next/navigation";
import { ErrorMessage } from "@/components/dashboard/Messages";

// For Server Components: "Try again" asks the server for the page once more.
export default function LoadError() {
  const router = useRouter();

  return (
    <div className="rounded-xl border bg-card">
      <ErrorMessage
        message="The server did not answer. Try again in a moment."
        onRetry={() => router.refresh()}
      />
    </div>
  );
}
