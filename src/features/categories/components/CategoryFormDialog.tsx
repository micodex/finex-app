import { useEffect, useState, type SubmitEvent } from "react";

// contexts
import { useCategories } from "@/features/categories/categoryContext";

// type imports
import type { Category, CategoryType } from "@/types/category";

// lucide icon imports
import { Tag } from "lucide-react";

// shadcn components imports
import { Field, FieldError, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// constant imports
import {
  CATEGORY_ICONS,
  ICON_OPTIONS,
} from "@/features/categories/categoryConstant";

interface CategoryFormDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  category?: Category | null; // to edit
}

export default function CategoryFormDialog({
  isOpen,
  onOpenChange,
  category,
}: CategoryFormDialogProps) {
  const { categories, addCategory, updateCategory } = useCategories();

  const [name, setName] = useState("");
  const [type, setType] = useState<CategoryType>("expense");
  const [icon, setIcon] = useState("Tag");
  const [nameError, setNameError] = useState("");

  const SelectedIconComponent = CATEGORY_ICONS[icon] ?? Tag;

  useEffect(() => {
    if (!isOpen) return;

    setName(category?.name ?? "");
    setType(category?.type ?? "expense");
    setIcon(category?.icon ?? "Tag");
    setNameError("");
  }, [isOpen, category]);

  function handleSave(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) {
      setNameError("نام دسته‌بندی را وارد کنید.");
      return;
    }

    const duplicate = categories.some(
      (category) =>
        category.name.trim().toLocaleLowerCase() ===
          trimmedName.toLocaleLowerCase() && category.id !== category?.id,
    );

    if (duplicate) {
      setNameError("دسته‌بندی دیگری با این نام وجود دارد.");
      return;
    }

    const values = {
      name: trimmedName,
      type,
      icon,
    };

    if (category) {
      updateCategory(category.id, values);
    } else {
      addCategory(values);
    }

    onOpenChange(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="font-bold">
            {category ? "ویرایش دسته‌بندی" : "ایجاد دسته‌بندی"}
          </DialogTitle>
          <DialogDescription>
            نام، نوع و آیکون دسته‌بندی را مشخص کنید.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSave}>
          <FieldGroup>
            <Field>
              <Label htmlFor="category-name">نام دسته‌بندی</Label>
              <div className="flex gap-2 items-center">
                <SelectedIconComponent className="size-5" />
                <Input
                  id="category-name"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    if (nameError) setNameError("");
                  }}
                  placeholder="مثلاً خرید روزانه"
                  aria-invalid={!!nameError} // !! turn to bolean
                />
              </div>
              <FieldError>{nameError && <span>{nameError}</span>}</FieldError>
            </Field>
            <Field>
              <Label>نوع دسته‌بندی</Label>
              <div className="grid grid-cols-2 gap-2 p-1 border rounded-full bg-muted/80">
                <Button
                  type="button"
                  onClick={() => setType("expense")}
                  variant={type === "expense" ? "mist" : "ghost"}
                  className={`rounded-full ${type === "expense" ? "" : "text-muted-foreground"}`}
                >
                  هزینه
                </Button>
                <Button
                  type="button"
                  onClick={() => setType("income")}
                  variant={type === "income" ? "mist" : "ghost"}
                  className={`rounded-full ${type === "income" ? "" : "text-muted-foreground"}`}
                >
                  درآمد
                </Button>
              </div>
            </Field>
            <Field>
              <Label>آیکون</Label>
              <div className="grid grid-cols-6 sm:grid-cols-8 gap-4 items-center mt-2 mb-4">
                {ICON_OPTIONS.map((item) => {
                  const Icon = CATEGORY_ICONS[item.value] ?? Tag;

                  return (
                    <Button
                      key={item.label}
                      type="button"
                      onClick={() => setIcon(item.value)}
                      size={"icon-lg"}
                      variant={icon === item.value ? "default" : "secondary"}
                      className="rounded-full"
                    >
                      <Icon className="size-4" />
                    </Button>
                  );
                })}
              </div>
            </Field>
          </FieldGroup>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              انصراف
            </Button>
            <Button type="submit">
              {category ? "ذخیره تغییرات" : "ایجاد دسته‌بندی"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
