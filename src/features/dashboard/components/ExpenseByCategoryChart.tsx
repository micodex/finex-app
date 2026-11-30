import { Label, Pie, PieChart } from "recharts";
import type { CategoryExpense } from "../dashboardUtils";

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
import { useMemo } from "react";
import { Info } from "lucide-react";

export const description = "A donut chart with text";

// chart date example
// const chartData = [
//   { browser: "chrome", expense: 275, fill: "var(--color-chrome)" },
//   { browser: "safari", expense: 200, fill: "var(--color-safari)" },
//   { browser: "firefox", expense: 287, fill: "var(--color-firefox)" },
//   { browser: "edge", expense: 173, fill: "var(--color-edge)" },
//   { browser: "other", expense: 190, fill: "var(--color-other)" },
// ];

const chartConfig = {
  expense: {
    label: "Expense",
  },
  shopping: {
    label: "shopping",
    color: "var(--chart-1)",
  },
  transport: {
    label: "transport",
    color: "var(--chart-2)",
  },
  home: {
    label: "home",
    color: "var(--chart-3)",
  },
  entertainment: {
    label: "entertainment",
    color: "var(--chart-4)",
  },
  uncategorized: {
    label: "uncategorized",
    color: "var(--chart-5)",
  },
  clothing: {
    label: "clothing",
    color: "var(--chart-1)",
  },
  health: {
    label: "health",
    color: "var(--chart-2)",
  },
  technology: {
    label: "technology",
    color: "var(--chart-3)",
  },
  bills: {
    label: "bills",
    color: "var(--chart-4)",
  },
  education: {
    label: "education",
    color: "var(--chart-5)",
  },
  food: {
    label: "food",
    color: "var(--chart-1)",
  },
  "other-expense": {
    label: "other",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

interface ExpenseByCategoryChartProps {
  chartData: CategoryExpense[];
}

export function ExpenseByCategoryChart({
  chartData,
}: ExpenseByCategoryChartProps) {
  const totalExpense = useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.expense, 0);
  }, []);

  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>هزینه‌ها بر اساس دسته‌بندی</CardTitle>
        <CardDescription>تفکیک هزینه‌های ماه جاری</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        {chartData.length === 0 ? (
          <div className="flex min-h-[250px] flex-col items-center justify-center gap-2 text-center">
            <Info size={28} />
            <p className="text-sm font-medium">
              هزینه‌ای در این ماه ثبت نشده است
            </p>
            <p className="text-xs text-muted-foreground">
              پس از ثبت هزینه، نمودار اینجا نمایش داده می‌شود.
            </p>
          </div>
        ) : (
          <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square max-h-[250px]"
          >
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie
                data={chartData}
                dataKey="expense"
                nameKey="category"
                innerRadius={60}
                strokeWidth={5}
              >
                <Label
                  content={({ viewBox }) => {
                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                      return (
                        <text
                          x={viewBox.cx}
                          y={viewBox.cy}
                          textAnchor="middle"
                          dominantBaseline="middle"
                        >
                          <tspan
                            x={viewBox.cx}
                            y={viewBox.cy}
                            className="fill-foreground text-xl font-bold"
                          >
                            {totalExpense.toLocaleString("fa-ir")}
                          </tspan>
                          <tspan
                            x={viewBox.cx}
                            y={(viewBox.cy || 0) + 24}
                            className="fill-muted-foreground"
                          >
                            تومان
                          </tspan>
                        </text>
                      );
                    }
                  }}
                />
              </Pie>
            </PieChart>
          </ChartContainer>
        )}
      </CardContent>
      {/* <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 leading-none font-medium">
          روند صعودی ۵.۲ درصدی در این ماه <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          نمایش کل هزینه‌ها
        </div>
      </CardFooter> */}
    </Card>
  );
}
