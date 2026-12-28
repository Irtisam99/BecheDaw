"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { formatMoney, formatMonth } from "@/lib/format";
import type { AdminStats } from "@/lib/types";

const config = {
  listings: { label: "New listings", color: "var(--chart-1)" },
  orders: { label: "Orders", color: "var(--chart-2)" },
};

// New listings and orders for each of the last 6 months
export default function ActivityChart({
  monthly,
}: {
  monthly: AdminStats["monthly"];
}) {
  return (
    <>
      <ChartContainer
        config={config}
        className="mt-4 aspect-auto h-64 w-full text-sm"
      >
        <BarChart data={monthly} barGap={2} margin={{ left: 0, right: 0 }}>
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis
            dataKey="month"
            tickFormatter={formatMonth}
            tickLine={false}
            axisLine={false}
            tickMargin={10}
          />
          <YAxis
            allowDecimals={false}
            tickLine={false}
            axisLine={false}
            width={32}
          />
          <ChartTooltip
            content={
              <ChartTooltipContent
                labelFormatter={(month) => formatMonth(String(month))}
              />
            }
          />
          <ChartLegend content={<ChartLegendContent className="text-sm" />} />
          <Bar
            dataKey="listings"
            fill="var(--color-listings)"
            radius={[4, 4, 0, 0]}
            barSize={18}
          />
          <Bar
            dataKey="orders"
            fill="var(--color-orders)"
            radius={[4, 4, 0, 0]}
            barSize={18}
          />
        </BarChart>
      </ChartContainer>

      {/* The same numbers as text, for people who can't use the charts */}
      <details className="mt-4">
        <summary className="w-fit cursor-pointer font-medium text-primary">
          Show the monthly numbers
        </summary>
        <div className="overflow-x-auto">
          <table className="mt-3 w-full text-left whitespace-nowrap">
            <thead className="text-sm text-muted-foreground">
              <tr className="[&_th]:py-2 [&_th]:pr-4 [&_th]:font-medium">
                <th scope="col">Month</th>
                <th scope="col">Listings</th>
                <th scope="col">Orders</th>
                <th scope="col">Revenue</th>
                <th scope="col">Sellers approved</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {monthly.map((item) => (
                <tr key={item.month} className="[&_td]:py-2 [&_td]:pr-4">
                  <td>{formatMonth(item.month)}</td>
                  <td>{item.listings}</td>
                  <td>{item.orders}</td>
                  <td>{formatMoney(item.revenue)}</td>
                  <td>{item.approvals}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </>
  );
}
