import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ChatMessage } from "@/lib/types";
import { cn } from "@/lib/utils";
import ChatListing from "./ChatListing";

const questions = [
  "Find a used phone under ৳30,000",
  "What does \"Like new\" mean?",
  "How do I choose a good price for my item?",
  "How do I become a seller?",
];

type ChatMessagesProps = {
  messages: ChatMessage[];
  isLoading: boolean;
  error: string;
  onAsk: (question: string) => void;
  onRetry: () => void;
  onLeave: () => void;
};

export default function ChatMessages({
  messages,
  isLoading,
  error,
  onAsk,
  onRetry,
  onLeave,
}: ChatMessagesProps) {
  const listRef = useRef<HTMLDivElement>(null);

  // Show the newest message when something is added.
  useEffect(() => {
    const list = listRef.current;
    list?.scrollTo({ top: list.scrollHeight });
  }, [messages, isLoading, error]);

  return (
    <div
      ref={listRef}
      role="log" // screen readers read new messages aloud
      className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-4 [scrollbar-width:thin]"
    >
      <Bubble role="assistant">
        Hi! Tell me what you want to buy or sell, and I will help you.
      </Bubble>

      {messages.length === 0 && (
        <div className="mt-2 flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">Try one of these</p>
          {questions.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => onAsk(question)}
              className="cursor-pointer rounded-lg border px-4 py-2.5 text-left outline-ring transition-colors hover:border-primary hover:text-primary focus-visible:outline-2"
            >
              {question}
            </button>
          ))}
        </div>
      )}

      {messages.map(({ role, content, listings = [] }, index) => (
        <div key={index} className="flex flex-col gap-3">
          <Bubble role={role}>{content}</Bubble>
          {listings.map((listing) => (
            <ChatListing key={listing._id} listing={listing} onOpen={onLeave} />
          ))}
        </div>
      ))}

      {isLoading && <Thinking />}

      {error && (
        <div className="flex flex-col items-start gap-2">
          <Bubble role="assistant">{error}</Bubble>
          <Button variant="outline" className="h-10 px-4 text-base" onClick={onRetry}>
            <RotateCw />
            Try again
          </Button>
        </div>
      )}
    </div>
  );
}

type BubbleProps = { role: ChatMessage["role"]; children: React.ReactNode };

// The text is shown as normal text, so code in an answer can never run.
function Bubble({ role, children }: BubbleProps) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "max-w-[88%] rounded-2xl px-4 py-2.5 wrap-break-word whitespace-pre-wrap",
        role === "user"
          ? "self-end rounded-br-sm bg-marigold text-marigold-foreground"
          : "self-start rounded-bl-sm bg-muted"
      )}
    >
      {children}
    </motion.p>
  );
}

function Thinking() {
  return (
    <div className="flex items-center gap-3 self-start rounded-2xl rounded-bl-sm bg-muted px-4 py-2.5">
      One moment
      <span aria-hidden className="flex gap-1">
        {[0, 0.15, 0.3].map((delay) => (
          <motion.span
            key={delay}
            animate={{ opacity: [0.25, 1, 0.25] }}
            transition={{ duration: 0.9, repeat: Infinity, delay }}
            className="size-2 rounded-full bg-primary"
          />
        ))}
      </span>
    </div>
  );
}
