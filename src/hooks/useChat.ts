import { useState } from "react";
import type { ChatMessage } from "@/lib/types";

// The conversation with the assistant. It lives in the memory of the page,
// so it starts empty again after a refresh.
export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Sends the whole conversation, because Gemini does not remember it.
  const ask = async (conversation: ChatMessage[]) => {
    setMessages(conversation);
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: conversation.map(({ role, content }) => ({ role, content })),
        }),
      });
      const answer = await response.json();

      if (response.ok) {
        setMessages([...conversation, { role: "assistant", ...answer }]);
      } else {
        setError(answer.message);
      }
    } catch {
      setError("I can't answer right now. Check your internet and try again.");
    }
    setIsLoading(false);
  };

  return {
    messages,
    isLoading,
    error,
    send: (text: string) => ask([...messages, { role: "user", content: text }]),
    retry: () => ask(messages), // the last question is still in there
  };
}
