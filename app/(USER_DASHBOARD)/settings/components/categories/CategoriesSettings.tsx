"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import Button from "@/app/components/ui/Button";
import Select from "@/app/components/ui/Select";
import TextField from "@/app/components/ui/Textfield";
import { resolveBusinessId } from "@/app/lib/api/businesses";
import { authEnabled } from "@/app/lib/api/config";
import {
  createExpenseCategory,
  deleteExpenseCategory,
  listExpenseCategories,
  type CategoryGroup,
  type ExpenseCategory,
} from "@/app/lib/api/settings";

type CategoryGroupLabel = "Business" | "Personal";

const groupOptions = [
  { value: "Business", label: "Business" },
  { value: "Personal", label: "Personal" },
];

const GROUP_VALUE: Record<CategoryGroupLabel, CategoryGroup> = {
  Business: "business",
  Personal: "personal",
};

function ChevronDownIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-grey-200"
      aria-hidden="true"
    >
      <path
        d="M4.5 8.5L12 15.5L19.5 8.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const CategoriesSettings = () => {
  const router = useRouter();
  const [group, setGroup] = useState<CategoryGroupLabel>("Business");
  const [newCategory, setNewCategory] = useState("");
  const [categories, setCategories] = useState<ExpenseCategory[]>([]);
  const [loading, setLoading] = useState(authEnabled());
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reload = async () => {
    const items = await listExpenseCategories();
    setCategories(items);
  };

  useEffect(() => {
    if (!authEnabled()) return;
    let cancelled = false;
    (async () => {
      try {
        const id = await resolveBusinessId();
        if (!id) {
          router.replace("/onboarding");
          return;
        }
        const items = await listExpenseCategories();
        if (!cancelled) setCategories(items);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not load categories");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [router]);

  const addCategory = async () => {
    const name = newCategory.trim();
    if (!name || saving) return;
    setSaving(true);
    setError(null);
    try {
      await createExpenseCategory({ name, group: GROUP_VALUE[group] });
      setNewCategory("");
      await reload();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not add category");
    } finally {
      setSaving(false);
    }
  };

  const removeCategory = async (category: ExpenseCategory) => {
    if (!category.id || category.in_use || category.built_in || saving) return;
    setSaving(true);
    setError(null);
    try {
      await deleteExpenseCategory(category.id);
      await reload();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not remove category");
    } finally {
      setSaving(false);
    }
  };

  const grouped: Record<CategoryGroupLabel, ExpenseCategory[]> = {
    Business: categories.filter((item) => item.group === "business"),
    Personal: categories.filter((item) => item.group === "personal"),
  };

  return (
    <section
      aria-labelledby="expense-categories-heading"
      className="flex w-full flex-col gap-4 rounded-[10px] border border-[#E7E7E7] bg-white p-6"
    >
      <div className="flex w-full flex-col gap-6">
        <div className="flex w-full flex-col gap-4">
          <h2
            id="expense-categories-heading"
            className="heading-6 text-black"
          >
            Expense categories
          </h2>

          <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center">
            <Select
              options={groupOptions}
              value={group}
              onChange={(value) => setGroup(value as CategoryGroupLabel)}
              aria-label="Category type"
              chevronIcon={<ChevronDownIcon />}
              containerClassName="w-full sm:w-44"
            />

            <TextField
              type="text"
              placeholder="New category name"
              aria-label="New category name"
              value={newCategory}
              onChange={(event) => setNewCategory(event.target.value)}
              containerClassName="sm:flex-1"
            />

            <Button
              size="sm"
              variant="primary"
              onClick={() => void addCategory()}
              disabled={saving || loading}
            >
              Add category
            </Button>
          </div>
        </div>

        {error ? (
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        ) : null}

        {loading ? (
          <p className="body-xsmall-regular text-grey-400">Loading categories.</p>
        ) : (
          <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-2">
            {(Object.keys(grouped) as CategoryGroupLabel[]).map((name) => (
              <div key={name} className="flex w-full flex-col gap-4">
                <h3 className="heading-6 text-black">{name}</h3>

                <div className="flex w-full flex-wrap gap-2">
                  {grouped[name].map((category) => {
                    const removable =
                      Boolean(category.id) && !category.in_use && !category.built_in;
                    return (
                      <Button
                        key={`${category.group}-${category.slug}`}
                        size="sm"
                        variant="secondary"
                        className="border-blue-50 text-grey-300"
                        onClick={() => void removeCategory(category)}
                        disabled={!removable || saving}
                        aria-label={
                          removable
                            ? `Remove ${category.name}`
                            : category.name
                        }
                      >
                        {category.name}
                      </Button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="body-xxsmall-regular text-grey-400">
        New categories appear when you add or edit an expense. A category that
        is in use cannot be removed. Select an unused category you added to
        remove it.
      </p>
    </section>
  );
};

export default CategoriesSettings;
