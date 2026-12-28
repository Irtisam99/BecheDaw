import type { Metadata } from "next";
import DashboardShell from "@/components/dashboard/DashboardShell";
import MotionProvider from "@/components/layout/MotionProvider";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "My account | Bechedaw" };

export default async function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireRole("user");

  return (
    <MotionProvider>
      <DashboardShell role="user" user={user}>
        {children}
      </DashboardShell>
    </MotionProvider>
  );
}
