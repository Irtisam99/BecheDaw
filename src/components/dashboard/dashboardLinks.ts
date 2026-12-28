import {
  LayoutDashboard,
  MessageSquareText,
  Package,
  ReceiptText,
  Shapes,
  ShoppingBag,
  Store,
  Users,
} from "lucide-react";

// The sidebar links for each role. The first one is the overview.
export const dashboardLinks = {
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
};

export type DashboardRole = keyof typeof dashboardLinks;
