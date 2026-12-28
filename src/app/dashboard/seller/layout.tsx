import type { Metadata } from "next";
import DashboardShell from "@/components/dashboard/DashboardShell";
import MotionProvider from "@/components/layout/MotionProvider";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Seller | Bechedaw" };

export default async function SellerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireRole("seller");

  return (
    <MotionProvider>
      <DashboardShell role="seller" user={user}>
        {children}
      </DashboardShell>
    </MotionProvider>
  );
}
