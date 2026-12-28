"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import CountUp from "@/components/dashboard/CountUp";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { formatMoney, formatMonth, formatShort } from "@/lib/format";
import type { AdminStats } from "@/lib/types";

const config = { revenue: { label: "Revenue", color: "var(--marigold)" } };

type RevenuePanelProps = { total: number; monthly: AdminStats["monthly"] };

// Total revenue, with a line for the last 6 months
export default function RevenuePanel({ total, monthly }: RevenuePanelProps) {
  return (
    <section className="flex h-full flex-col rounded-xl bg-brand p-5 text-brand-foreground sm:p-6">
      <h2 className="text-brand-foreground/80">Total revenue</h2>
      <p className="mt-1 font-heading text-4xl font-bold sm:text-5xl">
        <CountUp value={total} format={formatMoney} />
      </p>

      <ChartContainer
        config={config}
        className="mt-6 aspect-auto min-h-52 w-full flex-1 text-sm [&_.recharts-cartesian-axis-tick-value]:fill-brand-foreground/80"
      >
        <AreaChart data={monthly} margin={{ top: 8, right: 12, left: 0 }}>
          <CartesianGrid vertical={false} stroke="rgb(255 255 255 / 0.14)" />
          <XAxis
            dataKey="month"
            tickFormatter={formatMonth}
            tickLine={false}
            axisLine={false}
            tickMargin={10}
          />
          <YAxis
            tickFormatter={formatShort}
            tickLine={false}
            axisLine={false}
            width={44}
          />
          <ChartTooltip
            content={
              <ChartTooltipContent
                className="text-foreground"
                labelFormatter={(month) => formatMonth(String(month))}
                formatter={(value) => formatMoney(Number(value))}
              />
            }
          />
          <Area
            dataKey="revenue"
            type="monotone"
            stroke="var(--color-revenue)"
            strokeWidth={2}
            fill="var(--color-revenue)"
            fillOpacity={0.12}
            activeDot={{ r: 5, stroke: "var(--brand)", strokeWidth: 2 }}
          />
        </AreaChart>
      </ChartContainer>
    </section>
  );
}
