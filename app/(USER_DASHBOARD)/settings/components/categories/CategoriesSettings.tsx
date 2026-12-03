"use client";

import { useState } from "react";

import Button from "@/app/components/ui/Button";
import Select from "@/app/components/ui/Select";
import TextField from "@/app/components/ui/Textfield";

type CategoryGroup = "Business" | "Personal";

const INITIAL_CATEGORIES: Record<CategoryGroup, string[]> = {
  Business: [
    "Rent",
    "Salaries",
    "Transport",
    "Utilities",
    "Marketing",
    "Packaging",
    "Bank charges",
    "Others",
  ],
  Personal: [
    "House hold",
    "School fees",
    "Personal transport",
    "Family",
    "Others",
  ],
};

const groupOptions = [
  { value: "Business", label: "Business" },
  { value: "Personal", label: "Personal" },
];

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
  const [group, setGroup] = useState<CategoryGroup>("Business");
  const [newCategory, setNewCategory] = useState("");
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);

  const addCategory = () => {
    const name = newCategory.trim();
    if (!name) return;

    setCategories((current) => ({
      ...current,
      [group]: [...current[group], name],
    }));
    setNewCategory("");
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
              onChange={(value) => setGroup(value as CategoryGroup)}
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

            <Button size="sm" variant="primary" onClick={addCategory}>
              Add category
            </Button>
          </div>
        </div>

        <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-2">
          {(Object.keys(categories) as CategoryGroup[]).map((name) => (
            <div key={name} className="flex w-full flex-col gap-4">
              <h3 className="heading-6 text-black">{name}</h3>

              <div className="flex w-full flex-wrap gap-2">
                {categories[name].map((category) => (
                  <Button
                    key={`${name}-${category}`}
                    size="sm"
                    variant="secondary"
                    className="border-blue-50 text-grey-300"
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="body-xxsmall-regular text-grey-400">
        New categories appear when you add or edit an expense. A category that
        is in use cannot be removed.
      </p>
    </section>
  );
};

export default CategoriesSettings;
