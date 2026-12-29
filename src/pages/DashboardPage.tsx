import { useMemo, useState } from "react";

import { useTransactions } from "@/features/transactions/transactionContext";
import { useCategories } from "@/features/categories/categoryContext";

// icons
import {
  Plus,
  PiggyBank,
  TrendingDown,
  TrendingUp,
  WalletMinimal,
} from "lucide-react";

// shadcn
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// dialogs
import TransactionFormDialog from "@/features/transactions/components/TransactionFormDialog";
import CategoryFormDialog from "@/features/categories/components/CategoryFormDialog";

// utils
import {
  getAllTimeSummary,
  getCurrentMonthSummary,
  getRecentTransactions,
  getExpenseByCategory,
  getMonthlyIncomeExpenseSeries,
  getPersianMonthName,
} from "@/features/dashboard/dashboardUtils";

// charts
import { ExpenseByCategoryChart } from "@/features/dashboard/components/ExpenseByCategoryChart";
import { MonthlyIncomeExpenseChart } from "@/features/dashboard/components/MonthlyIncomeExpenseChart";

import RecentTransactionsTable from "@/features/dashboard/components/RecentTransactionsTable";
import { SAMPLE_TRANSACTIONS } from "@/features/transactions/transactionConstant";
import { formatAmount } from "@/features/transactions/transactionUtils";
import { Link } from "react-router-dom";
import DashboardSummaryCard from "@/features/dashboard/components/DashboardSummaryCard";

export default function DashboardPage() {
  const { transactions, addTransaction } = useTransactions();
  const { categories } = useCategories();

  const [isTransactionDialogOpen, setIsTransactionDialogOpen] = useState(false);
  const [isCategoryDialogOpen, setIsCategoryDialogOpen] = useState(false);

  function addSampleTransactions() {
    SAMPLE_TRANSACTIONS.forEach((transaction) => {
      addTransaction(transaction);
    });
  }

  // Dashboard calculations
  const allTimeSummary = useMemo(
    () => getAllTimeSummary(transactions),
    [transactions],
  );

  const currentMonthSummary = useMemo(
    () => getCurrentMonthSummary(transactions),
    [transactions],
  );

  const recentTransactions = useMemo(
    () => getRecentTransactions(transactions, 5),
    [transactions],
  );

  const expenseByCategory = useMemo(
    () => getExpenseByCategory(transactions, categories, "current-month"),
    [transactions, categories],
  );

  const monthlyIncomeExpense = useMemo(
    () => getMonthlyIncomeExpenseSeries(transactions, new Date(), 6),
    [transactions],
  );

  const currentMonthName = getPersianMonthName(new Date());

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">داشبورد</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            نمای کلی وضعیت مالی شما
          </p>
        </div>

        <div className="flex gap-2">
          <Button onClick={() => setIsTransactionDialogOpen(true)}>
            <Plus className="size-4" />
            تراکنش
          </Button>

          <Button
            variant="outline"
            onClick={() => setIsCategoryDialogOpen(true)}
          >
            <Plus className="size-4" />
            دسته‌بندی
          </Button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <DashboardSummaryCard
          title="مجموع هزینه"
          description={`هزینه‌های ${currentMonthName} ماه`}
          amount={formatAmount(currentMonthSummary.totalExpense)}
          icon={TrendingDown}
          color="red"
        />

        <DashboardSummaryCard
          title="مجموع درآمد"
          description={`درآمدهای ${currentMonthName} ماه`}
          amount={formatAmount(currentMonthSummary.totalIncome)}
          icon={TrendingUp}
          color="green"
        />

        <DashboardSummaryCard
          title="موجودی کل"
          description="خالص درآمد و هزینه کل"
          amount={formatAmount(allTimeSummary.netBalance)}
          icon={WalletMinimal}
          color="gray"
        />
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="min-w-0">
          <ExpenseByCategoryChart chartData={expenseByCategory} />
        </div>

        <div className="min-w-0 lg:col-span-2">
          <MonthlyIncomeExpenseChart chartData={monthlyIncomeExpense} />
        </div>
      </div>

      {/* Recent transactions */}
      <section className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold">آخرین تراکنش‌ها</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              تراکنش‌های ویرایش شده
            </p>
          </div>
          <Link to="/transactions" className="text-sm hover:text-primary">
            همه تراکنش‌ها
          </Link>
        </div>

        {recentTransactions.length === 0 ? (
          <Card className="py-16">
            <CardHeader className="flex flex-col items-center text-center">
              <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-muted">
                <PiggyBank className="size-6 text-muted-foreground" />
              </div>

              <CardTitle>هنوز تراکنشی ثبت نشده است</CardTitle>

              <CardDescription>
                اولین درآمد یا هزینه خود را ثبت کنید.
              </CardDescription>
            </CardHeader>

            <CardFooter className="justify-center gap-2">
              <Button onClick={() => setIsTransactionDialogOpen(true)}>
                <Plus className="size-4" />
                ثبت اولین تراکنش
              </Button>
              <Button
                variant={"secondary"}
                onClick={() => addSampleTransactions()}
              >
                <Plus className="size-4" />
                ثبت نمونه تراکنش
              </Button>
            </CardFooter>
          </Card>
        ) : (
          <Card className="overflow-hidden py-0 overflow-x-auto">
            <RecentTransactionsTable
              transactions={recentTransactions}
              categories={categories}
            />
          </Card>
        )}
      </section>

      {/* Dialogs */}
      <TransactionFormDialog
        open={isTransactionDialogOpen}
        onOpenChange={setIsTransactionDialogOpen}
      />

      <CategoryFormDialog
        isOpen={isCategoryDialogOpen}
        onOpenChange={setIsCategoryDialogOpen}
      />
    </section>
  );
}
