import {
  Banknote,
  Heart,
  LayoutDashboard,
  MessageSquareText,
  Package,
  ReceiptText,
  Shapes,
  ShoppingBag,
  Store,
  Truck,
  UserRound,
  Users,
} from "lucide-react";
import type { User } from "@/lib/auth";

// The sidebar links for each role. The first one is the overview.
const dashboardLinks = {
  admin: [
    { name: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
    { name: "Users", href: "/dashboard/admin/users", icon: Users },
    { name: "Sellers", href: "/dashboard/admin/sellers", icon: Store },
    { name: "Listings", href: "/dashboard/admin/listings", icon: Package },
    { name: "Categories", href: "/dashboard/admin/categories", icon: Shapes },
    { name: "Orders", href: "/dashboard/admin/orders", icon: ShoppingBag },
    {
      name: "Transactions",
      href: "/dashboard/admin/transactions",
      icon: ReceiptText,
    },
    {
      name: "Reviews",
      href: "/dashboard/admin/reviews",
      icon: MessageSquareText,
    },
  ],
  seller: [
    { name: "Overview", href: "/dashboard/seller", icon: LayoutDashboard },
    { name: "My Listings", href: "/dashboard/seller/listings", icon: Package },
    { name: "My Sales", href: "/dashboard/seller/sales", icon: Truck },
    { name: "My Purchases", href: "/dashboard/seller/purchases", icon: ShoppingBag },
    { name: "Wishlist", href: "/dashboard/seller/wishlist", icon: Heart },
    { name: "Income", href: "/dashboard/seller/income", icon: Banknote },
    { name: "Profile", href: "/dashboard/seller/profile", icon: UserRound },
  ],
  user: [
    { name: "Overview", href: "/dashboard/user", icon: LayoutDashboard },
    { name: "My Orders", href: "/dashboard/user/orders", icon: ShoppingBag },
    { name: "Wishlist", href: "/dashboard/user/wishlist", icon: Heart },
    { name: "Payments", href: "/dashboard/user/payments", icon: ReceiptText },
    { name: "My Reviews", href: "/dashboard/user/reviews", icon: MessageSquareText },
    { name: "Become a Seller", href: "/dashboard/user/become-seller", icon: Store },
    { name: "Profile", href: "/dashboard/user/profile", icon: UserRound },
  ],
};

export type DashboardRole = keyof typeof dashboardLinks;

// A seller who is not approved yet can't sell, so hide those links.
const sellingLinks = ["My Listings", "My Sales", "Income"];

export function getDashboardLinks(role: DashboardRole, user: User) {
  if (role === "seller" && user.sellerStatus !== "approved") {
    return dashboardLinks.seller.filter(
      (link) => !sellingLinks.includes(link.name)
    );
  }
  return dashboardLinks[role];
}

// "My Listings" is also the open link on /listings/create.
// The overview must match exactly, because every address starts with it.
export const isOpenLink = (pathname: string, href: string) =>
  pathname === href ||
  (href.split("/").length > 3 && pathname.startsWith(`${href}/`));
