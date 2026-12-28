"use client";

import { motion } from "motion/react";

type BarListProps = {
  items: { name: string; count: number }[];
  emptyText: string;
};

// Names with a bar behind the count. The bars grow when they appear.
export default function BarList({ items, emptyText }: BarListProps) {
  const biggest = Math.max(...items.map((item) => item.count), 1);
  const total = items.reduce((sum, item) => sum + item.count, 0);

  if (total === 0) return <p className="mt-4 text-muted-foreground">{emptyText}</p>;

  return (
    <ul className="mt-5 space-y-4">
      {items.map((item, index) => (
        <li key={item.name}>
          <div className="flex justify-between gap-4">
            <span className="truncate">{item.name}</span>
            <span className="font-semibold tabular-nums">{item.count}</span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${(item.count / biggest) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.06, ease: "easeOut" }}
              className="h-full rounded-full bg-chart-1"
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
