"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { formatMonth } from "@/lib/format";

const config = { orders: { label: "Orders", color: "var(--chart-1)" } };

type OrdersChartProps = { monthly: { month: string; orders: number }[] };

// How many orders came in, for each of the last 6 months
export default function OrdersChart({ monthly }: OrdersChartProps) {
  return (
    <ChartContainer
      config={config}
      className="mt-4 aspect-auto h-64 w-full text-sm"
    >
      <BarChart data={monthly} margin={{ left: 0, right: 0 }}>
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
        <Bar
          dataKey="orders"
          fill="var(--color-orders)"
          radius={[4, 4, 0, 0]}
          barSize={28}
        />
      </BarChart>
    </ChartContainer>
  );
}
