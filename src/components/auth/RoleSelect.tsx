"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export type Role = "user" | "seller";

const roles: { value: Role; title: string; text: string }[] = [
  { value: "user", title: "I want to buy", text: "Start shopping right away" },
  { value: "seller", title: "I want to sell", text: "Needs admin approval" },
];

type RoleSelectProps = { role: Role; onChange: (role: Role) => void };

// Two price tags. The marigold color slides to the one you pick.
export default function RoleSelect({ role, onChange }: RoleSelectProps) {
  return (
    <fieldset>
      <legend className="font-medium">What do you want to do?</legend>
      <div className="mt-1.5 grid grid-cols-2 gap-2">
        {roles.map((item) => {
          const selected = role === item.value;

          return (
            <label
              key={item.value}
              className={cn(
                "relative cursor-pointer rounded-lg py-3 pr-2 pl-9 outline-offset-2 outline-ring transition-colors has-focus-visible:outline-2",
                selected
                  ? "text-marigold-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {/* A real radio button, hidden, so the keyboard still works */}
              <input
                type="radio"
                name="role"
                value={item.value}
                checked={selected}
                onChange={() => onChange(item.value)}
                className="sr-only"
              />

              <span className="tag-left absolute inset-0 bg-muted [--tag-point:20px]" />
              {selected && (
                <motion.span
                  layoutId="selected-role"
                  className="tag-left absolute inset-0 bg-marigold [--tag-point:20px]"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="absolute top-1/2 left-4 size-2 -translate-y-1/2 rounded-full bg-background" />

              <span className="relative block font-semibold">{item.title}</span>
              <span className="relative block text-sm leading-snug">
                {item.text}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
