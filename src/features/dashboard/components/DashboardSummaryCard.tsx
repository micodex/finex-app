import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";

const colorVariants = {
  red: {
    card: "ring-destructive/10",
    glow: "bg-destructive/10",
    icon: "bg-destructive/10 text-destructive",
    amount: "text-destructive",
  },
  green: {
    card: "ring-green-500/10 dark:ring-green-200/10",
    glow: "bg-green-500/10",
    icon: "bg-green-500/10 text-green-600 dark:text-green-400",
    amount: "text-green-600 dark:text-green-400",
  },
  primary: {
    card: "ring-primary/10",
    glow: "bg-primary/20",
    icon: "bg-primary/10 text-primary",
    amount: "text-foreground",
  },
  gray: {
    card: "ring-gray-600/10 dark:ring-gray-200/10",
    glow: "bg-gray-500/10",
    icon: "bg-gray-500/10 text-gray-600 dark:text-gray-400",
    amount: "text-gray-600 dark:text-gray-400",
  },
} as const;

type DashboardSummaryCardProps = {
  title: string;
  description: string;
  amount: string;
  icon: LucideIcon;
  color?: keyof typeof colorVariants;
};

export default function DashboardSummaryCard({
  title,
  description,
  amount,
  icon: Icon,
  color = "gray",
}: DashboardSummaryCardProps) {
  const styles = colorVariants[color];

  return (
    <Card className={`relative overflow-hidden ${styles.card}`}>
      <div
        aria-hidden
        className={`pointer-events-none absolute -bottom-10 -left-10 size-32 rounded-full ${styles.glow} blur-3xl`}
      />

      <CardHeader className="relative z-2">
        <CardAction>
          <div
            className={`flex size-10 items-center justify-center rounded-full ${styles.icon}`}
          >
            <Icon className="size-5" />
          </div>
        </CardAction>

        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>

      <CardContent className="relative flex items-center gap-2 z-2">
        <p className={`text-xl font-bold tabular-nums ${styles.amount}`}>
          {amount}
        </p>
        <span className="text-muted-foreground">تومان</span>
      </CardContent>
    </Card>
  );
}
