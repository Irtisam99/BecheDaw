"use client"; // error files must be Client Components

import ErrorScreen from "@/components/shared/ErrorScreen";

type ErrorPageProps = { error: unknown; retry: () => void };

// A page of the website broke. The navbar and the footer are still there.
export default function ErrorPage(props: ErrorPageProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <ErrorScreen {...props} />
    </div>
  );
}
