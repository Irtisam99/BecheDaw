"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { formatMonth } from "@/lib/format";
import { cn } from "@/lib/utils";

type MonthChartProps = {
  name: string; // what we count, like "Orders"
  months: { month: string; count: number }[];
  className?: string; // the height of the chart
};

// One bar for each of the last 6 months
export default function MonthChart({
  name,
  months,
  className = "h-64",
}: MonthChartProps) {
  return (
    <ChartContainer
      config={{ count: { label: name, color: "var(--chart-1)" } }}
      className={cn("mt-4 aspect-auto w-full text-sm", className)}
    >
      <BarChart data={months} margin={{ left: 0, right: 0 }}>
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
          tickCount={4} // few enough to fit in a low chart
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
          dataKey="count"
          fill="var(--color-count)"
          radius={[4, 4, 0, 0]}
          barSize={28}
        />
      </BarChart>
    </ChartContainer>
  );
}
