import { useMemo } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

import { formatDate } from "@/features/transactions/transactionUtils";

import type { Transaction } from "@/types/transaction";
import type { Category } from "@/types/category";

interface recentTransactionsTableProps {
  transactions: Transaction[];
  categories: Category[];
}
export default function RecentTransactionsTable({
  transactions,
  categories,
}: recentTransactionsTableProps) {
  const categoryMap = useMemo(
    () => new Map(categories.map((category) => [category.id, category])),
    [categories],
  );

  return (
    <Table className="min-w-[680px]">
      <TableHeader>
        <TableRow className="bg-accent hover:bg-secondary *:font-semibold">
          <TableHead>عنوان</TableHead>
          <TableHead>تاریخ</TableHead>
          <TableHead>نوع</TableHead>
          <TableHead>دسته‌بندی</TableHead>
          <TableHead className="text-end">مبلغ</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {transactions.map((transaction: Transaction) => {
          const isIncome = transaction.type === "income";

          const categoryName = transaction.categoryId
            ? categoryMap.get(transaction.categoryId)?.name
            : undefined;

          return (
            <TableRow key={transaction.id}>
              <TableCell className="py-3 font-medium">
                {transaction.title}
              </TableCell>

              <TableCell className="whitespace-nowrap">
                {formatDate(new Date(`${transaction.date}T12:00:00`))}
              </TableCell>

              <TableCell>
                <Badge
                  variant={isIncome ? "success" : "outline"}
                  className="whitespace-nowrap"
                >
                  {isIncome ? (
                    <ArrowDownLeft className="size-3.5" />
                  ) : (
                    <ArrowUpRight className="size-3.5" />
                  )}
                  {isIncome ? "درآمد" : "هزینه"}
                </Badge>
              </TableCell>

              <TableCell>{categoryName ?? "بدون دسته‌بندی"}</TableCell>

              <TableCell className="text-end font-medium tabular-nums">
                <div
                  className={
                    isIncome
                      ? "font-semibold text-emerald-600 dark:text-emerald-400"
                      : "font-semibold"
                  }
                >
                  {transaction.amount}
                </div>
                <span className="text-xs text-muted-foreground">
                  {transaction.currency === "IRT" ? "تومان" : "ریال"}
                </span>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
