import { useMemo, useState } from "react";

// contexts
import { useCategories } from "@/features/categories/categoryContext";
import { useTransactions } from "@/features/transactions/transactionContext";

// type imports
import type { Category } from "@/types/category";
import type { CategoryFilter } from "@/features/categories/categoryConstant";

// lucide icon imports
import {
  ArrowDownLeft,
  ArrowUpRight,
  ListFilter,
  Pencil,
  Plus,
  Tag,
  Trash2,
} from "lucide-react";

// shadcn components imports
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

// constant imports
import {
  CATEGORY_ICONS,
  FILTER_OPTIONS,
} from "@/features/categories/categoryConstant";
import CategoryFormDialog from "@/features/categories/components/CategoryFormDialog";

export default function CategoriesPage() {
  const { categories, deleteCategory } = useCategories();
  const { transactions } = useTransactions();

  const [filter, setFilter] = useState<CategoryFilter>("all");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(
    null,
  );

  const filteredCategories = useMemo(() => {
    if (filter === "all") return categories;

    return categories.filter((category) => category.type === filter);
  }, [categories, filter]);

  const incomeCount = categories.filter(
    (category) => category.type === "income",
  ).length;

  const expenseCount = categories.filter(
    (category) => category.type === "expense",
  ).length;

  const affectedTransactionCount = categoryToDelete
    ? transactions.filter(
        (transaction) => transaction.categoryId === categoryToDelete.id,
      ).length
    : 0;

  function handleCreate() {
    setEditingCategory(null);
    setIsFormOpen(true);
  }

  function handleDelete() {
    if (!categoryToDelete) return;

    deleteCategory(categoryToDelete.id);
    setCategoryToDelete(null);
  }

  function handleEdit(category: Category) {
    setEditingCategory(category);
    setIsFormOpen(true);
  }

  return (
    <section className="space-y-6">
      {/* section header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">دسته‌بندی‌ها</h1>
          <p className="text-sm text-muted-foreground">
            دسته‌بندی‌های درآمد و هزینه خود را مدیریت کنید.
          </p>
        </div>

        <Button onClick={handleCreate}>
          <Plus data-icon="inline-start" />
          دسته‌بندی جدید
        </Button>
      </div>

      {/* category count */}
      <div className="grid gap-3 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center justify-between py-4 gap-3">
            <span className="text-sm text-muted-foreground">
              کل دسته‌بندی‌ها
            </span>
            <span className="text-2xl font-semibold tabular-nums">
              {categories.length}
            </span>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between py-4 gap-3">
            <span className="text-sm text-muted-foreground">
              دسته‌بندی درآمد
            </span>
            <span className="text-2xl font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
              {incomeCount}
            </span>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between py-4 gap-3">
            <span className="text-sm text-muted-foreground">
              دسته‌بندی هزینه
            </span>
            <span className="text-2xl font-semibold tabular-nums text-rose-600 dark:text-rose-400">
              {expenseCount}
            </span>
          </CardContent>
        </Card>
      </div>

      {/* filter categories */}
      <Card>
        <CardContent className="flex flex-wrap items-center gap-2">
          <span className="text-muted-foreground">
            <ListFilter className="size-4" />
          </span>
          {FILTER_OPTIONS.map((option) => (
            <Button
              key={option.value}
              type="button"
              size="sm"
              variant={filter === option.value ? "default" : "outline"}
              onClick={() => setFilter(option.value)}
            >
              {option.label}
            </Button>
          ))}

          <span className="ms-auto text-sm text-muted-foreground">
            {filteredCategories.length} دسته‌بندی
          </span>
        </CardContent>
      </Card>

      {/* category cards */}
      {filteredCategories.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-3 py-12 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-muted">
              <Tag className="size-5 text-muted-foreground" />
            </div>
            <div className="space-y-1">
              <h2 className="font-semibold">دسته‌بندی‌ای وجود ندارد</h2>
              <p className="text-sm text-muted-foreground">
                برای این فیلتر دسته‌بندی‌ای پیدا نشد. می‌توانید یک دسته‌بندی
                جدید ایجاد کنید.
              </p>
            </div>
            <Button onClick={() => setIsFormOpen(true)}>
              <Plus data-icon="inline-start" />
              افزودن دسته‌بندی
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filteredCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.icon] ?? Tag;
            const categoryLabel =
              category.type === "expense" ? "هزینه" : "درآمد";
            const isIncome = category.type === "expense";

            return (
              <Card key={category.id} className="min-w-0">
                <CardHeader className="flex-row items-center justify-between gap-3">
                  <div className="flex gap-3">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-muted">
                      <Icon className="size-6" />
                    </div>

                    <div className="flex flex-col justify-between ">
                      <CardTitle className="truncate">
                        {category.name}
                      </CardTitle>
                      <Badge
                        variant={
                          category.type === "income"
                            ? "default"
                            : category.type === "expense"
                              ? "outline"
                              : "default"
                        }
                      >
                        {isIncome ? <ArrowUpRight /> : <ArrowDownLeft />}
                        {categoryLabel}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="flex items-center justify-end gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => handleEdit(category)}
                    aria-label={`ویرایش ${category.name}`}
                  >
                    <Pencil data-icon="inline-start" />
                    ویرایش
                  </Button>

                  <Button
                    type="button"
                    size="sm"
                    variant="destructive"
                    onClick={() => setCategoryToDelete(category)}
                    aria-label={`حذف ${category.name}`}
                  >
                    <Trash2 data-icon="inline-start" />
                    حذف
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <CategoryFormDialog
        isOpen={isFormOpen}
        onOpenChange={setIsFormOpen}
        category={editingCategory}
      />

      {/* delete dialog */}
      <AlertDialog
        open={categoryToDelete !== null}
        onOpenChange={(open) => {
          if (!open) setCategoryToDelete(null);
        }}
      >
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia>
              <Trash2 />
            </AlertDialogMedia>
            <AlertDialogTitle className="font-semibold">
              حذف دسته‌بندی
            </AlertDialogTitle>
            <AlertDialogDescription>
              {categoryToDelete && (
                <>
                  آیا از حذف دسته‌بندی{" "}
                  <span className="font-semibold">
                    « {categoryToDelete.name} »
                  </span>{" "}
                  مطمئن هستید؟{" "}
                  {affectedTransactionCount > 0 ? (
                    <span>
                      {affectedTransactionCount} تراکنش مرتبط به{" "}
                      <span className="font-semibold">« بدون دسته‌بندی »</span>{" "}
                      منتقل می‌شود. خود تراکنش‌ها حذف نخواهند شد.
                    </span>
                  ) : (
                    <p> این دسته‌بندی تراکنش مرتبطی ندارد.</p>
                  )}
                </>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel>انصراف</AlertDialogCancel>
            <AlertDialogAction variant={"destructive"} onClick={handleDelete}>
              حذف دسته‌بندی
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}
