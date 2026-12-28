import Footer from "@/components/layout/Footer";
import MotionProvider from "@/components/layout/MotionProvider";
import Navbar from "@/components/layout/Navbar";
import WishlistProvider from "@/components/wishlist/WishlistProvider";

// Every page inside the (main) folder gets the navbar and footer.
export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MotionProvider>
      <WishlistProvider>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </WishlistProvider>
    </MotionProvider>
  );
}
