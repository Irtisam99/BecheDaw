import { redirect } from "next/navigation";
import MotionProvider from "@/components/layout/MotionProvider";
import { getSession } from "@/lib/session";

// Login and Register live here. They have no navbar or footer,
// so the visitor can focus on the form.
export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Someone who is already logged in does not need these pages.
  const session = await getSession();
  if (session) redirect("/");

  return (
    <MotionProvider>
      <main className="flex-1">{children}</main>
    </MotionProvider>
  );
}
