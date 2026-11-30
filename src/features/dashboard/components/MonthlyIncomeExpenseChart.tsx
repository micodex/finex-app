// import { TrendingUp } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  // CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

export const description = "A multiple bar chart";

// input date example
// const chartData = [
//   { month: "تیر", income: 5, expense: 2 },
//   { month: "مرداد", income: 5, expense: 5 },
//   { month: "شهریور", income: 5, expense: 2 },
//   { month: "مهر", income: 5, expense: 7 },
//   { month: "آبان", income: 5, expense: 2 },
//   { month: "آذر", income: 5, expense: 4 },
// ];

const chartConfig = {
  income: {
    label: "درامد",
    color: "var(--chart-1)",
  },
  expense: {
    label: "هزینه",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig;

import type { MonthlyIncomeExpense } from "../dashboardUtils";
interface MonthlyIncomeExpenseChartProps {
  chartData: MonthlyIncomeExpense[];
}

export function MonthlyIncomeExpenseChart({
  chartData,
}: MonthlyIncomeExpenseChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>روند درآمد و هزینه</CardTitle>
        <CardDescription>مقایسه درآمد و هزینه در شش ماه اخیر</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={true}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 7)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Bar dataKey="income" fill="var(--color-chart-1)" radius={8} />
            <Bar dataKey="expense" fill="var(--color-chart-3)" radius={8} />
          </BarChart>
        </ChartContainer>
      </CardContent>
      {/* <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 leading-none font-medium">
          Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          Showing total visitors for the last 6 months
        </div>
      </CardFooter> */}
    </Card>
  );
}
