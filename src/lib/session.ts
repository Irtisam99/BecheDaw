import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth, type User } from "./auth";

// Put this in a dashboard layout. It only lets one role in.
// Our Express server checks the role again for every request.
export async function requireRole(role: "user" | "seller" | "admin") {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const user: User = session.user;
  if (user.role !== role) redirect("/unauthorized");
  return user;
}
