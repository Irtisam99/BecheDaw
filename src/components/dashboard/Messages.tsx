"use client";

import { motion } from "motion/react";
import { RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";

type EmptyMessageProps = { title: string; text: string };

// Shown when a list has nothing in it: an empty price tag that swings
export function EmptyMessage({ title, text }: EmptyMessageProps) {
  return (
    <div className="flex flex-col items-center px-6 py-14 text-center">
      <motion.span
        initial={{ rotate: 14 }}
        animate={{ rotate: 0 }}
        transition={{ type: "spring", stiffness: 70, damping: 4 }}
        className="tag-top relative block h-20 w-14 origin-top bg-muted [--tag-point:16px]"
      >
        <span className="absolute top-4 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-card" />
      </motion.span>
      <h2 className="mt-5 font-heading text-xl font-bold">{title}</h2>
      <p className="mt-1 max-w-sm text-muted-foreground">{text}</p>
    </div>
  );
}

type ErrorMessageProps = { message: string; onRetry: () => void };

export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center px-6 py-14 text-center"
    >
      <h2 className="font-heading text-xl font-bold">This did not load</h2>
      <p className="mt-1 text-muted-foreground">{message}</p>
      <Button onClick={onRetry} className="mt-5 h-11 gap-2 px-5 text-base">
        <RotateCw />
        Try again
      </Button>
    </div>
  );
}
