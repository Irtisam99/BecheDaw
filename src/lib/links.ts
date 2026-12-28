// All site links live here, so the navbar and footer always match.

export const navLinks = [
  { name: "Home", href: "/" },
  { name: "Browse Listings", href: "/listings" },
  { name: "Categories", href: "/categories" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Browse Listings", href: "/listings" },
  { name: "Categories", href: "/categories" },
];

export const companyLinks = [
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Terms", href: "/terms" },
];

// Where "Start selling" goes. It depends on who is looking.
export function getSellHref(role?: string | null) {
  if (role === "user") return "/dashboard/user/become-seller";
  if (role === "seller") return "/dashboard/seller/listings/create";
  return "/register?role=seller"; // a visitor: "Sell" is pre-selected there
}

// Where one person finds the things they bought
export const getOrdersHref = (role?: string | null) =>
  role === "seller" ? "/dashboard/seller/purchases" : "/dashboard/user/orders";

// After login we open the page in "?next=". Anyone can write an address there,
// so we only accept a page of our own website.
export function getSafeNext(next: unknown) {
  if (typeof next !== "string") return "/";
  const isOurs = /^\/(?![/\\])/.test(next); // one slash at the start, not two
  return isOurs ? next : "/";
}

// The links in the menu under the profile photo, for each role.
const userMenuLinks = {
  user: [
    { name: "Dashboard", href: "/dashboard/user" },
    { name: "My Orders", href: "/dashboard/user/orders" },
    { name: "Profile Settings", href: "/dashboard/user/profile" },
  ],
  seller: [
    { name: "Dashboard", href: "/dashboard/seller" },
    { name: "My Listings", href: "/dashboard/seller/listings" },
    { name: "My Orders", href: "/dashboard/seller/purchases" },
    { name: "Profile Settings", href: "/dashboard/seller/profile" },
  ],
  admin: [
    { name: "Dashboard", href: "/dashboard/admin" },
    { name: "All Orders", href: "/dashboard/admin/orders" },
  ],
};

export function getUserMenuLinks(role?: string | null) {
  if (role === "admin") return userMenuLinks.admin;
  if (role === "seller") return userMenuLinks.seller;
  return userMenuLinks.user;
}

// "/" must match exactly. Other links also match their inner pages.
export const isActiveLink = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);
