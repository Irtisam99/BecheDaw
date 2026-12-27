"use client";

import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const changeTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    const newTheme = theme === "dark" ? "light" : "dark";

    // Older browsers: change the theme without the animation.
    if (!document.startViewTransition) {
      setTheme(newTheme);
      return;
    }

    // Tell the CSS where the button is, so the circle starts from it.
    const button = event.currentTarget.getBoundingClientRect();
    const page = document.documentElement.style;
    page.setProperty("--toggle-x", `${button.left + button.width / 2}px`);
    page.setProperty("--toggle-y", `${button.top + button.height / 2}px`);

    // The browser animates from the old look to the new one (see globals.css).
    document.startViewTransition(() => flushSync(() => setTheme(newTheme)));
  };

  return (
    <Button
      variant="ghost"
      aria-label="Switch between day and night mode"
      onClick={changeTheme}
      className="relative size-11"
    >
      {/* Both icons are here. CSS shows the right one for the theme. */}
      <Sun className="size-5 scale-100 rotate-0 transition-transform duration-500 dark:scale-0 dark:-rotate-90" />
      <Moon className="absolute size-5 scale-0 rotate-90 transition-transform duration-500 dark:scale-100 dark:rotate-0" />
    </Button>
  );
}
