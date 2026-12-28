"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { formatDate, formatMoney } from "@/lib/format";
import type { Order } from "@/lib/types";
import StatusTag from "./StatusTag";
import Thumb from "./Thumb";

type RecentOrdersProps = {
  orders: Order[];
  emptyText: string;
  getHref: (order: Order) => string;
};

// A short list of orders for the overview pages
export default function RecentOrders({
  orders,
  emptyText,
  getHref,
}: RecentOrdersProps) {
  if (orders.length === 0) {
    return <p className="mt-4 text-muted-foreground">{emptyText}</p>;
  }

  return (
    <ul className="mt-2 divide-y">
      {orders.map((order, index) => (
        <motion.li
          key={order._id}
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
        >
          <Link
            href={getHref(order)}
            className="group flex items-center gap-3 rounded-lg py-3 outline-ring focus-visible:outline-2"
          >
            <Thumb src={order.listing?.images?.[0]} />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold underline-offset-4 group-hover:underline">
                {order.listing?.title ?? "Removed listing"}
              </p>
              <p className="truncate text-sm text-muted-foreground">
                {order.buyer?.name ?? order.seller?.name ?? "Deleted account"},{" "}
                {formatDate(order.createdAt)}
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <span className="font-semibold tabular-nums">
                {formatMoney(order.amount)}
              </span>
              <StatusTag status={order.status} />
            </div>
          </Link>
        </motion.li>
      ))}
    </ul>
  );
}
