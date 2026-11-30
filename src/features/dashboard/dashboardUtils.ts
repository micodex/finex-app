import type { Category } from "@/types/category";
import type { Transaction } from "@/types/transaction";

const PERSIAN_MONTH_NAMES = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
] as const;

export interface DashboardSummary {
  totalIncome: number;
  totalExpense: number;
  netBalance: number;
}

interface JalaliDateParts {
  year: number;
  month: number;
  day: number;
}

// ---- formaters ----
export const formatToman = (amount: number) =>
  `${amount.toLocaleString("fa-IR")} تومان`;

// format persian date with latin numbers
const persianDateFormatter = new Intl.DateTimeFormat(
  "en-US-u-ca-persian-nu-latn",
  {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    timeZone: "Asia/Tehran",
  },
);

const persianMonthFormatter = new Intl.DateTimeFormat("fa-IR", {
  month: "long",
  timeZone: "Asia/Tehran",
});

// ---- utility  ----

function getJalaliParts(date: Date): JalaliDateParts {
  // current jalali year, month, day
  const nowParts = persianDateFormatter.formatToParts(date);

  const year = Number(nowParts.find((p) => p.type === "year")?.value);
  const month = Number(nowParts.find((p) => p.type === "month")?.value);
  const day = Number(nowParts.find((p) => p.type === "day")?.value);

  return { year, month, day };
}

// helper to safely parse dates without browser timezone shifting issues
function parseToUTCDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split("-").map(Number);

  return new Date(Date.UTC(year, month - 1, day));
}

/**
 * Converts a stored Gregorian date-only string (YYYY-MM-DD)
 * into a Jalali year/month key in the Iran timezone.
 *
 * Noon UTC is used to prevent the date from shifting when
 * formatting it in Asia/Tehran.
 */
function getJalaliMonthKey(dateString: string): string | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateString);

  if (!match) {
    return null;
  }

  const [, yearString, monthString, dayString] = match;

  const year = Number(yearString);
  const month = Number(monthString);
  const day = Number(dayString);

  const date = new Date(Date.UTC(year, month - 1, day, 12));

  // Reject invalid dates such as 2026-02-30.
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  const parts = getJalaliParts(date);

  if (!parts) {
    return null;
  }

  return `${parts.year}-${String(parts.month).padStart(2, "0")}`;
}

/**
 * Returns the current Jalali year/month key in Iran.
 */
function getCurrentJalaliMonthKey(now: Date = new Date()): string {
  const parts = getJalaliParts(now);

  if (!parts) {
    throw new Error("Invalid date provided to getCurrentJalaliMonthKey.");
  }

  return `${parts.year}-${String(parts.month).padStart(2, "0")}`;
}

// funcion to get persian month name from a date string: "2026-11-23" -> "آذر"
export const getPersianMonthName = (date: Date) => {
  const dateObj = date instanceof Date ? date : new Date(date);
  return persianMonthFormatter.format(dateObj);
};

// ---- dashboard utility functions ----

// calculates all-time income, expenses and net balance.
export function getAllTimeSummary(
  transactions: Transaction[],
): DashboardSummary {
  const summary = transactions.reduce<DashboardSummary>(
    (summary, item) => {
      if (item.type === "income") {
        summary.totalIncome += item.amount;
      } else {
        summary.totalExpense += item.amount;
      }
      return summary;
    },
    {
      totalIncome: 0,
      totalExpense: 0,
      netBalance: 0,
    },
  );

  summary.netBalance = summary.totalIncome - summary.totalExpense;

  return summary;
}

// calculates income and expenses and balance for the current Jalali month
export function getCurrentMonthSummary(
  transactions: Transaction[],
): DashboardSummary {
  // current persian month and year
  const { year: currentJalaliYear, month: currentJalaliMonth } = getJalaliParts(
    new Date(),
  );

  const summary = transactions.reduce<DashboardSummary>(
    (acc, item) => {
      // extract persian month and year for each transaction
      const itemDate = parseToUTCDate(item.date);
      const { year: itemJalaliYear, month: itemJalaliMonth } =
        getJalaliParts(itemDate);

      // check if the transaction belongs to the current Jalali month/year
      if (
        itemJalaliYear === currentJalaliYear &&
        itemJalaliMonth === currentJalaliMonth
      ) {
        if (item.type === "income") {
          acc.totalIncome += item.amount;
        } else if (item.type === "expense") {
          acc.totalExpense += item.amount;
        }
      }

      return acc;
    },
    {
      totalIncome: 0,
      totalExpense: 0,
      netBalance: 0,
    },
  );

  summary.netBalance = summary.totalIncome - summary.totalExpense;

  return summary;
}

/**
 * Returns the most recently updated transactions.
 *
 * Invalid updatedAt values are placed after valid timestamps.
 * The original transactions array is not mutated.
 */
export function getRecentTransactions(
  transactions: Transaction[],
  limit = 5,
): Transaction[] {
  if (limit <= 0) {
    return [];
  }

  return [...transactions]
    .sort((a, b) => {
      const aUpdatedAt = Date.parse(a.updatedAt);
      const bUpdatedAt = Date.parse(b.updatedAt);

      const safeA = Number.isNaN(aUpdatedAt) ? -Infinity : aUpdatedAt;
      const safeB = Number.isNaN(bUpdatedAt) ? -Infinity : bUpdatedAt;

      if (safeA !== safeB) {
        return safeB - safeA;
      }

      const aCreatedAt = Date.parse(a.createdAt);
      const bCreatedAt = Date.parse(b.createdAt);

      const safeCreatedA = Number.isNaN(aCreatedAt) ? -Infinity : aCreatedAt;
      const safeCreatedB = Number.isNaN(bCreatedAt) ? -Infinity : bCreatedAt;

      return safeCreatedB - safeCreatedA;
    })
    .slice(0, Math.floor(limit));
}

/**
 *
 * @param transactions all transactions
 * @param limit transaction limit
 * @returns Transaction[]
 */
export function getSortedTransactionsByDate(
  transactions: Transaction[],
  limit?: number,
) {
  const sortedTransactions = [...transactions].sort((a, b) =>
    b.date.localeCompare(a.date),
  );

  return sortedTransactions.slice(0, Math.floor(limit || 1));
}

export interface MonthlyIncomeExpense {
  month: string;
  income: number;
  expense: number;
}

/**
 * Builds the last N Jalali months, including months with zero expenses.
 * Results are ordered from oldest to newest.
 */

/**
 * Returns income and expense totals for the last N Jalali months.
 *
 * Results are ordered from oldest to newest.
 * Months without transactions are included with zero values.
 */
export function getMonthlyIncomeExpenseSeries(
  transactions: Transaction[],
  now: Date = new Date(),
  monthCount = 6,
): MonthlyIncomeExpense[] {
  if (!Number.isInteger(monthCount) || monthCount <= 0) {
    return [];
  }

  const currentMonthKey = getCurrentJalaliMonthKey(now);
  const [currentYear, currentMonth] = currentMonthKey.split("-").map(Number);

  const months: {
    key: string;
    month: string;
    income: number;
    expense: number;
  }[] = [];

  for (let offset = monthCount - 1; offset >= 0; offset--) {
    const absoluteMonth = currentYear * 12 + currentMonth - 1 - offset;

    const year = Math.floor(absoluteMonth / 12);
    const month = (absoluteMonth % 12) + 1;

    const key = `${year}-${String(month).padStart(2, "0")}`;

    months.push({
      key,
      month: PERSIAN_MONTH_NAMES[month - 1],
      income: 0,
      expense: 0,
    });
  }

  const monthMap = new Map(months.map((item) => [item.key, item]));

  for (const transaction of transactions) {
    const monthKey = getJalaliMonthKey(transaction.date);

    if (!monthKey) {
      continue;
    }

    const month = monthMap.get(monthKey);

    if (!month) {
      continue;
    }

    if (transaction.type === "income") {
      month.income += transaction.amount;
    } else {
      month.expense += transaction.amount;
    }
  }

  return months.map(({ month, income, expense }) => ({
    month,
    income,
    expense,
  }));
}

export type ExpensePeriod = "current-month" | "all-time";

export interface CategoryExpense {
  category: string;
  expense: number;
  fill: string;
}

/**
 * Returns expense totals grouped by category.
 *
 * period:
 * - current-month: Current Jalali month in Asia/Tehran.
 * - all-time: All available transactions.
 */
export function getExpenseByCategory(
  transactions: Transaction[],
  categories: Category[],
  period: ExpensePeriod = "current-month",
  now: Date = new Date(),
): CategoryExpense[] {
  const currentMonthKey =
    period === "current-month" ? getCurrentJalaliMonthKey(now) : null;

  const expenseCategories = new Map(
    categories
      .filter((category) => category.type === "expense")
      .map((category) => [category.id, category]),
  );

  const totals = new Map<string, number>();

  for (const transaction of transactions) {
    if (transaction.type !== "expense") {
      continue;
    }

    if (
      currentMonthKey &&
      getJalaliMonthKey(transaction.date) !== currentMonthKey
    ) {
      continue;
    }

    const categoryId =
      transaction.categoryId && expenseCategories.has(transaction.categoryId)
        ? transaction.categoryId
        : null;

    const key = categoryId ?? "__uncategorized__";

    totals.set(key, (totals.get(key) ?? 0) + transaction.amount);
  }

  return [...totals.entries()]
    .map(([key, expense]) => {
      const category =
        key === "__uncategorized__" ? undefined : expenseCategories.get(key);

      const colorKey = key === "__uncategorized__" ? "uncategorized" : key;

      return {
        category: category?.name ?? "بدون دسته‌بندی",
        expense,
        fill: `var(--color-${colorKey})`,
      };
    })
    .sort((a, b) => b.expense - a.expense);
}
