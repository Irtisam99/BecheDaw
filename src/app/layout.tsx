import type { Metadata } from "next";
import { Bricolage_Grotesque, Hind_Siliguri } from "next/font/google";
import Chatbot from "@/components/chatbot/Chatbot";
import ThemeProvider from "@/components/layout/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const headingFont = Bricolage_Grotesque({
  variable: "--font-heading",
  subsets: ["latin"],
});

const bodyFont = Hind_Siliguri({
  variable: "--font-sans",
  subsets: ["latin", "bengali"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Bechedaw | Buy and sell pre-owned goods",
  description: "A community marketplace for pre-owned goods in Bangladesh.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // scroll-pt-28 is the space of the sticky navbar. Without it, a new page
  // can open already scrolled down.
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth" // tells Next.js that we use smooth scrolling
      className={`${headingFont.variable} ${bodyFont.variable} h-full scroll-pt-28 motion-safe:scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          {children}
          {/* On every page. Without a login only when .env says "false". */}
          <Chatbot needsLogin={process.env.CHATBOT_REQUIRE_AUTH !== "false"} />
          <Toaster position="top-center" />
        </ThemeProvider>
      </body>
    </html>
  );
}
