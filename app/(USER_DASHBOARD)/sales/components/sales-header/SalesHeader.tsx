import { ChevronDown } from "@/app/components/svgs/svg";
import Button from "@/app/components/ui/Button";
import Select from "@/app/components/ui/Select";
import { Plus } from "lucide-react";

export type SalesPeriod = "this_week" | "this_month" | "last_month" | "this_year";

const periodOptions = [
  { value: "this_week", label: "This week" },
  { value: "this_month", label: "This month" },
  { value: "last_month", label: "Last month" },
  { value: "this_year", label: "This year" },
];

type SalesHeaderProps = {
  onAddSale: () => void;
  period: SalesPeriod;
  onPeriodChange: (period: SalesPeriod) => void;
  updatedLabel: string;
};

const SalesHeader = ({
  onAddSale,
  period,
  onPeriodChange,
  updatedLabel,
}: SalesHeaderProps) => (
  <div className="flex flex-col gap-1.75">
      <div className="flex items-center gap-1">
        <p className="uppercase text-[11px] leading-4 tracking-[0.55px] text-grey-200">
          TRADING LEDGER
        </p>
        <div className="w-1 h-1 rounded-full bg-grey-400" />
        <p className="text-[11px] text-yellow-500 leading-4 tracking-[0.33px]">
          {updatedLabel}
        </p>
      </div>
      <div className="flex flex-col lg:flex-row lg:items-center items-start gap-3 justify-between w-full">
        <div className="flex flex-col gap-1.5 items-start">
          <h5 className="text-black font-semibold">Sales</h5>
          <p className="body-xsmall-medium text-grey-300">
            See how your business is selling across all store channels.
          </p>
        </div>

        <div className="flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:w-fit lg:gap-6">
          <Select
            options={periodOptions}
            value={period}
            onChange={(value) => onPeriodChange(value as SalesPeriod)}
            aria-label="Sales period"
            searchable={false}
            chevronIcon={<ChevronDown className="text-grey-400" />}
            containerClassName="w-full lg:w-44"
          />
          <Button
            variant="primary"
            onClick={onAddSale}
            size="sm"
            className="w-full lg:w-fit"
            leadingIcon={<Plus />}
          >
            Add Sales
          </Button>
        </div>
      </div>
    </div>
);

export default SalesHeader;
