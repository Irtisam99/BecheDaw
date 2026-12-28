"use client";

import { useLayoutEffect, useRef } from "react";
import { animate, useReducedMotion } from "motion/react";

type CountUpProps = { value: number; format?: (value: number) => string };

// A number that counts up from 0 when it appears
export default function CountUp({ value, format = String }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();

  // useLayoutEffect runs before the screen is painted, so the final number
  // never flashes before the counting starts.
  useLayoutEffect(() => {
    if (reduceMotion || !ref.current) return;
    ref.current.textContent = format(0);

    const animation = animate(0, value, {
      duration: 0.9,
      ease: "easeOut",
      onUpdate: (current) => {
        if (ref.current) ref.current.textContent = format(Math.round(current));
      },
    });
    return () => animation.stop();
  }, [value, format, reduceMotion]);

  return <span ref={ref}>{format(value)}</span>;
}
