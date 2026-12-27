"use client";

import { MotionConfig } from "motion/react";

// Turns off movement for people who ask their device for less motion.
export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
