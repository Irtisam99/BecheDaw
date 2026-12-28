"use client";

import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Sparkles } from "lucide-react";
import MotionProvider from "@/components/layout/MotionProvider";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import ChatWindow from "./ChatWindow";

// The round button in the corner of every page. It opens the chat.
export default function Chatbot({ needsLogin }: { needsLogin: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();

  const close = () => {
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  // Not beside the login and register forms: there it is only in the way.
  if (["/login", "/register"].includes(pathname)) return null;

  // On a phone, the page of an item has a bar with the price at the bottom.
  const hasBuyBar = /^\/listings\/.+/.test(pathname);

  return (
    <MotionProvider>
      {/* The key empties the chat when another person logs in. */}
      <ChatWindow
        key={session?.user.id ?? "visitor"}
        isOpen={isOpen}
        onClose={close}
        needsLogin={needsLogin && !session && !isPending}
      />

      <motion.button
        ref={buttonRef}
        type="button"
        aria-label={isOpen ? "Close the assistant" : "Ask the assistant"}
        aria-expanded={isOpen}
        onClick={() => (isOpen ? close() : setIsOpen(true))}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={cn(
          "fixed right-4 bottom-4 z-40 grid size-14 cursor-pointer place-items-center rounded-full bg-brand text-marigold shadow-lg ring-2 ring-background outline-offset-4 outline-ring focus-visible:outline-2 sm:right-6 sm:bottom-6",
          hasBuyBar && "max-lg:bottom-22"
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isOpen ? "close" : "open"}
            initial={{ rotate: -45, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 45, opacity: 0 }}
            transition={{ duration: 0.12 }}
          >
            {isOpen ? (
              <ChevronDown className="size-6" />
            ) : (
              <Sparkles className="size-6" />
            )}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </MotionProvider>
  );
}
