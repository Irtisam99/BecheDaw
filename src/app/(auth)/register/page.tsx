import type { Metadata } from "next";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = { title: "Register | Bechedaw" };

// "Start selling" opens /register?role=seller, so "Sell" is already selected.
export default async function RegisterPage({
  searchParams,
}: PageProps<"/register">) {
  const { role } = await searchParams;

  return <RegisterForm initialRole={role === "seller" ? "seller" : "user"} />;
}
