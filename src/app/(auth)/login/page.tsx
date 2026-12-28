import type { Metadata } from "next";
import LoginForm from "@/components/auth/LoginForm";
import { getAuthError } from "@/lib/auth-errors";

export const metadata: Metadata = { title: "Login | Bechedaw" };

// If Google login fails, the visitor comes back to /login?error=some_code.
export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { error } = await searchParams;
  const googleError = error ? getAuthError({ code: String(error) }) : "";

  return <LoginForm googleError={googleError} />;
}
