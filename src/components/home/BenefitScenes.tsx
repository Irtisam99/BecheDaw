"use client";

import { motion } from "motion/react";
import {
  BadgeCheck,
  CreditCard,
  LockKeyhole,
  Sparkles,
  Star,
  Store,
  UserRound,
} from "lucide-react";

// Five small moving pictures, one for each benefit.
// They only explain the idea. The names and prices in them are examples.

const pop = { type: "spring", stiffness: 260, damping: 16 } as const;

export function VerifiedScene() {
  return (
    <div className="relative w-64 rounded-2xl bg-card p-6 text-card-foreground">
      <span className="grid size-16 place-items-center rounded-full bg-secondary text-primary">
        <UserRound className="size-8" />
      </span>
      <p className="mt-4 font-heading text-xl font-bold">Your seller</p>
      <p className="text-muted-foreground">Checked by our admin team</p>
      {/* The stamp comes down onto the card */}
      <motion.span
        initial={{ scale: 2.4, rotate: 20, opacity: 0 }}
        animate={{ scale: 1, rotate: -10, opacity: 1 }}
        transition={{ ...pop, delay: 0.35 }}
        className="absolute -top-5 -right-6 flex items-center gap-1.5 rounded-lg bg-marigold px-4 py-2 font-heading text-lg font-bold text-marigold-foreground"
      >
        <BadgeCheck className="size-5" />
        Verified
      </motion.span>
    </div>
  );
}

export function ModeratedScene() {
  return (
    <div className="flex w-72 flex-col gap-3">
      {["Teak study table", "Hero cycle, 26 inch", "Class 10 book set"].map(
        (title, index) => (
          <motion.div
            key={title}
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.35, delay: index * 0.12 }}
            className="flex items-center justify-between gap-3 rounded-xl bg-card p-4 text-card-foreground"
          >
            <span className="truncate font-medium">{title}</span>
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ ...pop, delay: 0.6 + index * 0.3 }}
              className="tag-left bg-success py-1 pr-3 pl-5 text-sm font-medium text-success-foreground [--tag-point:10px]"
            >
              Approved
            </motion.span>
          </motion.div>
        )
      )}
    </div>
  );
}

export function PaymentScene() {
  return (
    <div className="flex w-72 items-center justify-between">
      <span className="grid size-20 place-items-center rounded-2xl bg-card text-primary">
        <CreditCard className="size-9" />
      </span>
      {/* The money travels along the line, with a lock on it */}
      <span className="relative h-0.5 flex-1 bg-brand-foreground/40">
        <motion.span
          initial={{ left: "0%" }}
          animate={{ left: "100%" }}
          transition={{ duration: 1.3, delay: 0.3, ease: "easeInOut" }}
          className="absolute top-1/2 z-10 -mt-7 -ml-7 grid size-14 place-items-center rounded-full bg-marigold text-marigold-foreground"
        >
          <LockKeyhole className="size-6" />
        </motion.span>
      </span>
      <motion.span
        initial={{ scale: 1 }}
        animate={{ scale: [1, 1.12, 1] }}
        transition={{ duration: 0.4, delay: 1.5 }}
        className="grid size-20 place-items-center rounded-2xl bg-card text-primary"
      >
        <Store className="size-9" />
      </motion.span>
    </div>
  );
}

export function ReviewScene() {
  return (
    <div className="w-72 rounded-2xl bg-card p-6 text-card-foreground">
      <div className="flex gap-1.5">
        {[0, 1, 2, 3, 4].map((star) => (
          <motion.span
            key={star}
            initial={{ scale: 0, rotate: -60 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ ...pop, delay: 0.2 + star * 0.12 }}
          >
            <Star className="size-9 fill-marigold text-marigold" />
          </motion.span>
        ))}
      </div>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.95 }}
        className="mt-4 text-lg"
      >
        Looks exactly like the photos, and the seller was kind.
      </motion.p>
    </div>
  );
}

export function AssistantScene() {
  return (
    <div className="flex w-72 flex-col gap-3 text-base">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="ml-auto rounded-2xl rounded-br-sm bg-marigold px-4 py-2.5 text-marigold-foreground"
      >
        A used cycle under ৳10,000?
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mr-6 rounded-2xl rounded-bl-sm bg-card px-4 py-3 text-card-foreground"
      >
        <span className="flex items-center gap-2 font-semibold text-primary">
          <Sparkles className="size-4" />
          Bechedaw Assistant
        </span>
        <span className="mt-1 block">
          I found one in Mirpur for ৳8,000. Want to see it?
        </span>
      </motion.div>
    </div>
  );
}
