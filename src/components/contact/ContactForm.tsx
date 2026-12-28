"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SubmitButton } from "@/components/auth/FormButtons";
import FormField from "@/components/auth/FormField";
import FormMessage from "@/components/auth/FormMessage";
import TextAreaField from "@/components/auth/TextAreaField";
import { Button } from "@/components/ui/button";
import { api, ApiError } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { type FormErrors, validateContact } from "@/lib/validation";
import { cn } from "@/lib/utils";

const topics = ["Buying", "Selling", "Payment", "Something else"];

export default function ContactForm() {
  const { data: session } = authClient.useSession();
  const [typed, setTyped] = useState<{ name?: string; email?: string }>({});
  const [topic, setTopic] = useState(topics[0]);
  const [text, setText] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"open" | "sending" | "sent">("open");

  // Logged in? Then the name and email are filled in, until you change them.
  const name = typed.name ?? session?.user.name ?? "";
  const email = typed.email ?? session?.user.email ?? "";

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    const values = { name, email, message: text };
    const newErrors = validateContact(values);
    setErrors(newErrors);
    const firstError = Object.keys(newErrors)[0];
    if (firstError) {
      document.getElementsByName(firstError)[0]?.focus();
      return;
    }

    setStatus("sending");
    try {
      await api("/contact", { method: "POST", body: { ...values, topic } });
      setText("");
      setStatus("sent");
    } catch (error) {
      if (error instanceof ApiError) {
        setErrors(error.errors);
        setMessage(error.message);
      }
      setStatus("open");
    }
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "sent" ? (
        <motion.div
          key="sent"
          role="status"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex min-h-110 flex-col items-center justify-center text-center"
        >
          <motion.p
            initial={{ rotate: -30, scale: 0.5 }}
            animate={{ rotate: -4, scale: 1 }}
            transition={{ type: "spring", stiffness: 160, damping: 8 }}
            className="tag-left relative bg-marigold py-4 pr-10 pl-20 font-heading text-4xl font-bold text-marigold-foreground [--tag-point:34px]"
          >
            <span className="absolute top-1/2 left-8 size-4 -translate-y-1/2 rounded-full bg-card" />
            Sent
          </motion.p>
          <h2 className="mt-8 font-heading text-3xl font-bold">
            Thank you, {name.split(" ")[0]}
          </h2>
          <p className="mt-2 max-w-sm text-lg text-muted-foreground">
            We have your message. The answer goes to {email}.
          </p>
          <Button
            variant="outline"
            onClick={() => setStatus("open")}
            className="mt-6 h-12 px-6 text-base"
          >
            Write another message
          </Button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.2 }}
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5"
        >
          <h2 className="font-heading text-3xl font-bold">Send us a message</h2>

          <fieldset>
            <legend className="mb-2 font-medium">What is it about?</legend>
            <div className="flex flex-wrap gap-2">
              {topics.map((name) => (
                <label
                  key={name}
                  className={cn(
                    "flex h-11 cursor-pointer items-center rounded-lg border px-4 font-medium transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
                    name === topic
                      ? "border-primary bg-primary text-primary-foreground"
                      : "hover:bg-muted"
                  )}
                >
                  <input
                    type="radio"
                    name="topic"
                    value={name}
                    checked={name === topic}
                    onChange={() => setTopic(name)}
                    className="sr-only"
                  />
                  {name}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              label="Name"
              name="name"
              autoComplete="name"
              maxLength={60}
              placeholder="Your full name"
              value={name}
              onChange={(event) => {
                setTyped({ ...typed, name: event.target.value });
                setErrors({ ...errors, name: "" });
              }}
              error={errors.name}
            />
            <FormField
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={100}
              placeholder="name@example.com"
              value={email}
              onChange={(event) => {
                setTyped({ ...typed, email: event.target.value });
                setErrors({ ...errors, email: "" });
              }}
              error={errors.email}
            />
          </div>
          <TextAreaField
            label="Message"
            name="message"
            rows={5}
            maxLength={500}
            placeholder="Is it about an order? Then add the order number, like #A1B2C3."
            value={text}
            onChange={(event) => {
              setText(event.target.value);
              setErrors({ ...errors, message: "" });
            }}
            error={errors.message}
          />
          <FormMessage message={message} />
          <SubmitButton isLoading={status === "sending"} loadingText="Sending...">
            Send message
          </SubmitButton>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
