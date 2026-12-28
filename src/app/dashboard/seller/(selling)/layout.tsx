import AccountStatus from "@/components/seller/AccountStatus";
import { requireRole } from "@/lib/session";

// Only approved sellers see the pages in this folder.
// Purchases and profile are outside of it, so every seller can open those.
export default async function SellingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireRole("seller");

  if (user.sellerStatus !== "approved") {
    return <AccountStatus status={user.sellerStatus} />;
  }
  return children;
}
