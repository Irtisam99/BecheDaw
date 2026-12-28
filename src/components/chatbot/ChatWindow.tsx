import { AnimatePresence, motion } from "motion/react";
import { Sparkles, X } from "lucide-react";
import { useChat } from "@/hooks/useChat";
import ChatInput from "./ChatInput";
import ChatLogin from "./ChatLogin";
import ChatMessages from "./ChatMessages";

type ChatWindowProps = {
  isOpen: boolean;
  onClose: () => void;
  needsLogin: boolean;
};

// The conversation stays here when the window closes, so it is still there
// when it opens again. Full screen on a phone, a small window on a computer.
export default function ChatWindow({
  isOpen,
  onClose,
  needsLogin,
}: ChatWindowProps) {
  const { messages, isLoading, error, send, retry } = useChat();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.section
          role="dialog"
          aria-label="Bechedaw Assistant"
          onKeyDown={(event) => event.key === "Escape" && onClose()}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex origin-bottom-right flex-col overflow-hidden bg-card text-card-foreground sm:inset-auto sm:right-6 sm:bottom-24 sm:h-[min(36rem,calc(100dvh-8rem))] sm:w-96 sm:rounded-2xl sm:border sm:shadow-xl"
        >
          <header className="flex items-center gap-3 bg-brand px-4 py-3 text-brand-foreground">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-marigold text-marigold-foreground">
              <Sparkles className="size-5" />
            </span>
            <div className="flex-1">
              <h2 className="font-heading text-lg leading-tight font-bold">
                Bechedaw Assistant
              </h2>
              <p className="text-sm text-brand-foreground/80">
                Helps you buy and sell
              </p>
            </div>
            <button
              type="button"
              aria-label="Close the chat"
              onClick={onClose}
              className="-mr-2 grid size-11 cursor-pointer place-items-center rounded-lg outline-brand-foreground transition-colors hover:bg-brand-foreground/10 focus-visible:outline-2"
            >
              <X className="size-5" />
            </button>
          </header>

          {needsLogin ? (
            <ChatLogin onLeave={onClose} />
          ) : (
            <>
              <ChatMessages
                messages={messages}
                isLoading={isLoading}
                error={error}
                onAsk={send}
                onRetry={retry}
                onLeave={onClose}
              />
              <ChatInput isLoading={isLoading} onSend={send} />
            </>
          )}
        </motion.section>
      )}
    </AnimatePresence>
  );
}
