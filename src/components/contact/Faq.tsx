"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";

const questions = [
  {
    question: "Do I need an account to look around?",
    answer: "No. You only need one to buy, to save things or to sell.",
  },
  {
    question: "How can I pay?",
    answer:
      "Online, on the page of SSLCommerz. They accept cards and mobile banking such as bKash and Nagad. We do not take cash.",
  },
  {
    question: "The item is not like the photos. What now?",
    answer:
      "Open the order in your dashboard and press \"Ask for a refund\". Tell us what is wrong. An admin reads it and decides.",
  },
  {
    question: "Why is my new listing not online yet?",
    answer:
      "An admin looks at every new listing first. The bell in your dashboard tells you when it is online, or why it was not accepted.",
  },
  {
    question: "How do I become a seller?",
    answer:
      "Open your dashboard and choose \"Become a Seller\". You need a name for your shop and a photo of your NID or trade license.",
  },
  {
    question: "Can a seller also buy things?",
    answer: "Yes. Sellers find everything they bought under \"My Purchases\".",
  },
];

// Only one answer is open at a time.
export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <ul className="divide-y border-y">
      {questions.map(({ question, answer }, index) => {
        const isOpen = index === open;
        return (
          <li key={question}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`answer-${index}`}
                onClick={() => setOpen(isOpen ? -1 : index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-lg py-5 text-left font-heading text-xl font-bold outline-ring focus-visible:outline-2"
              >
                {question}
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-marigold text-marigold-foreground"
                >
                  <Plus className="size-5" />
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`answer-${index}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl pr-12 pb-6 text-lg text-muted-foreground">
                    {answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
