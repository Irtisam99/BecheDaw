import type { Metadata } from "next";
import DashboardShell from "@/components/dashboard/DashboardShell";
import MotionProvider from "@/components/layout/MotionProvider";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Admin | Bechedaw" };

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireRole("admin");

  return (
    <MotionProvider>
      <DashboardShell role="admin" user={user}>
        {children}
      </DashboardShell>
    </MotionProvider>
  );
}
