import Footer from "@/components/layout/Footer";
import MotionProvider from "@/components/layout/MotionProvider";
import Navbar from "@/components/layout/Navbar";

// Every page inside the (main) folder gets the navbar and footer.
export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MotionProvider>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </MotionProvider>
  );
}
