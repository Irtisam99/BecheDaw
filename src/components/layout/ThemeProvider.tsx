"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

// Remembers the visitor's choice and adds the "dark" class to <html>.
export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
