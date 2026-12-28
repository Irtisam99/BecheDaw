import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAuth, type User } from "./auth";

// "cache" means: ask the database only once, even if two layouts need it.
export const getSession = cache(async () => {
  const visitor = await headers(); // first, so Next.js never does this while building
  const auth = await getAuth();
  return auth.api.getSession({ headers: visitor });
});

// For a page that every logged in person can open.
// A visitor logs in first, and then comes back to "path".
export async function requireLogin(path: string) {
  const session = await getSession();
  if (!session) redirect(`/login?next=${encodeURIComponent(path)}`);

  const user: User = session.user;
  return user;
}

// Put this in a dashboard layout. It only lets one role in.
// Our Express server checks the role again for every request.
export async function requireRole(role: "user" | "seller" | "admin") {
  const session = await getSession();
  if (!session) redirect("/login");

  const user: User = session.user;
  // A buyer whose application was approved is a seller now.
  if (role === "user" && user.role === "seller") redirect("/dashboard/seller");
  if (user.role !== role) redirect("/unauthorized");
  return user;
}
