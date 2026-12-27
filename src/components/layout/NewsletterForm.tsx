"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// UI only: the email is not saved anywhere.
export default function NewsletterForm() {
  const [message, setMessage] = useState("");

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("Our newsletter is coming soon. Your email was not saved.");
  };

  return (
    <form onSubmit={handleSubmit} className="w-full lg:max-w-sm xl:max-w-md">
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          type="email"
          required
          aria-label="Email address"
          placeholder="you@example.com"
          className="h-11 border-transparent bg-white text-marigold-foreground placeholder:text-marigold-foreground/70 md:text-base dark:bg-white"
        />
        <Button
          type="submit"
          className="h-11 bg-brand px-6 text-base text-brand-foreground hover:bg-brand/85"
        >
          Subscribe
        </Button>
      </div>
      <p aria-live="polite" className="text-sm not-empty:mt-2">
        {message}
      </p>
    </form>
  );
}
