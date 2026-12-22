import { Calendar, ChevronDown } from "@/app/components/svgs/svg";
import Button from "@/app/components/ui/Button";
import { Plus } from "lucide-react";
import { currentMonthLabel } from "@/lib/formatters";

type ExpensesHeaderProps = {
  onAddExpense: () => void;
};

const ExpensesHeader = ({ onAddExpense }: ExpensesHeaderProps) => (
  <div className="flex flex-col lg:flex-row lg:items-center items-start gap-3 justify-between w-full">
    <div className="flex flex-col gap-1.5 items-start">
      <h5 className="text-black font-semibold">Expenses</h5>
      <p className="body-xsmall-medium text-grey-300">
        Business, personal and owner withdrawals, kept apart.
      </p>
    </div>

    <div className="flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:w-fit lg:gap-6">
      <button className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#e7e7e7] bg-white px-2.5 py-2 body-xsmall-medium text-black lg:w-fit">
        <Calendar className="text-grey-400" />
        {currentMonthLabel()}
        <ChevronDown className="text-grey-400" />
      </button>
      <Button
        variant="primary"
        size="sm"
        onClick={onAddExpense}
        className="w-full lg:w-fit"
        leadingIcon={<Plus />}
      >
        Add expense
      </Button>
    </div>
  </div>
);

export default ExpensesHeader;
