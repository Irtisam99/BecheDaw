"use client"; // error files must be Client Components

import MotionProvider from "@/components/layout/MotionProvider";
import ErrorScreen from "@/components/shared/ErrorScreen";

type ErrorPageProps = { error: unknown; retry: () => void };

// For everything outside of the (main) folder, like the dashboards
export default function ErrorPage(props: ErrorPageProps) {
  return (
    <MotionProvider>
      <main className="mx-auto w-full max-w-5xl px-4 py-10">
        <ErrorScreen {...props} />
      </main>
    </MotionProvider>
  );
}
