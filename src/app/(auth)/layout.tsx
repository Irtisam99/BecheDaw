import MotionProvider from "@/components/layout/MotionProvider";

// Login and Register live here. They have no navbar or footer,
// so the visitor can focus on the form.
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MotionProvider>
      <main className="flex-1">{children}</main>
    </MotionProvider>
  );
}
