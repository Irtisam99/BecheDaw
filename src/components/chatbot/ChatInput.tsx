import { useEffect, useRef, useState } from "react";
import { SendHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ChatInputProps = { isLoading: boolean; onSend: (text: string) => void };

export default function ChatInput({ isLoading, onSend }: ChatInputProps) {
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // On a computer you can type as soon as the window opens. Not on a phone,
  // because there the keyboard would cover the questions.
  useEffect(() => {
    if (window.innerWidth >= 640) inputRef.current?.focus();
  }, []);

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!text.trim() || isLoading) return;
    onSend(text.trim());
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 border-t p-3">
      <Input
        ref={inputRef}
        aria-label="Your message"
        placeholder="Ask about an item or a price"
        maxLength={500}
        autoComplete="off"
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="h-11 flex-1 px-3.5 md:text-base"
      />
      <Button
        type="submit"
        aria-label="Send"
        disabled={!text.trim() || isLoading}
        className="size-11"
      >
        <SendHorizontal className="size-5" />
      </Button>
    </form>
  );
}
