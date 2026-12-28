"use client";

import { createPortal } from "react-dom";
import { getConditionName } from "@/lib/conditions";
import { formatDate, formatMoney } from "@/lib/format";
import type { OrderDetails } from "@/lib/types";

// Only for paper and PDF. You don't see it on the screen.
// It sits directly in <body>, so globals.css can hide the rest while printing.
export default function Receipt({ order }: { order: OrderDetails }) {
  const { buyer, seller, listing, payment } = order;

  const rows = [
    ["Order ID", order._id],
    ["Transaction ID", payment?.transactionId],
    ["Paid on", formatDate(payment?.createdAt ?? order.createdAt)],
    ["Paid with", payment?.method],
    ["Status", order.paymentStatus === "paid" ? "Paid" : "Refunded"],
  ];

  return createPortal(
    <div className="receipt hidden bg-white p-10 text-black print:block">
      <div className="flex items-end justify-between border-b-2 border-black pb-5">
        <p className="font-heading text-3xl font-bold">Bechedaw.com</p>
        <p className="font-heading text-2xl">Payment receipt</p>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-10">
        <div>
          <p className="font-bold">Buyer</p>
          <p>{buyer?.name ?? "Deleted account"}</p>
          <p>{buyer?.email}</p>
          <p>{order.shippingPhone}</p>
          <p>{order.shippingAddress}</p>
        </div>
        <div>
          <p className="font-bold">Seller</p>
          <p>{seller?.businessName || seller?.name || "Deleted account"}</p>
          <p>{seller?.email}</p>
        </div>
      </div>

      <table className="mt-10 w-full text-left">
        <thead>
          <tr className="border-b border-black">
            <th className="py-2">Item</th>
            <th className="py-2">Condition</th>
            <th className="py-2 text-right">Price</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b">
            <td className="py-3">{listing?.title ?? "Removed listing"}</td>
            <td className="py-3">
              {listing && getConditionName(listing.condition)}
            </td>
            <td className="py-3 text-right">{formatMoney(order.amount)}</td>
          </tr>
          <tr className="font-heading text-xl font-bold">
            <td className="py-4" colSpan={2}>
              Total
            </td>
            <td className="py-4 text-right">{formatMoney(order.amount)}</td>
          </tr>
        </tbody>
      </table>

      <dl className="mt-8 space-y-1">
        {rows.map(([name, value]) => (
          <div key={name} className="flex gap-4">
            <dt className="w-40">{name}</dt>
            <dd className="font-medium">{value}</dd>
          </div>
        ))}
      </dl>
    </div>,
    document.body
  );
}

// Opens the print window. There, "Save as PDF" makes a file with this name.
export function printReceipt(orderId: string) {
  const oldTitle = document.title;
  document.title = `Bechedaw receipt ${orderId.slice(-6).toUpperCase()}`;
  window.print();
  document.title = oldTitle;
}
