import { headers } from "next/headers";
import { redirect } from "next/navigation";
import MotionProvider from "@/components/layout/MotionProvider";
import { auth } from "@/lib/auth";

// Login and Register live here. They have no navbar or footer,
// so the visitor can focus on the form.
export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Someone who is already logged in does not need these pages.
  const session = await auth.api.getSession({ headers: await headers() });
  if (session) redirect("/");

  return (
    <MotionProvider>
      <main className="flex-1">{children}</main>
    </MotionProvider>
  );
}
