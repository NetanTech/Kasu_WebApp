"use client";

import { ChevronDown } from "lucide-react";
import Select from "@/app/components/ui/Select";

type RevenueProfitYearFilterProps = {
  years: number[];
  value: number;
  onChange: (year: number) => void;
};

const RevenueProfitYearFilter = ({
  years,
  value,
  onChange,
}: RevenueProfitYearFilterProps) => {
  const options = years.map((year) => ({
    value: String(year),
    label: String(year),
  }));

  return (
    <div className="w-24">
      <Select
        aria-label="Select chart year"
        size="sm"
        searchable={false}
        options={options}
        value={String(value)}
        onChange={(next) => {
          const year = Number(next);
          if (Number.isFinite(year) && year > 0) onChange(year);
        }}
        chevronIcon={<ChevronDown size={12} className="text-grey-400" />}
      />
    </div>
  );
};

export default RevenueProfitYearFilter;
