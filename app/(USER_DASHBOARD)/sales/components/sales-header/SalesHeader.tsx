import { Calendar, ChevronDown } from "@/app/components/svgs/svg";
import Button from "@/app/components/ui/Button";
import { Plus } from "lucide-react";

type SalesHeaderProps = {
  onAddSale: () => void;
};

const SalesHeader = ({ onAddSale }: SalesHeaderProps) => (
  <div className="flex flex-col gap-1.75">
      <div className="flex items-center gap-1">
        <p className="uppercase text-[11px] leading-4 tracking-[0.55px] text-grey-200">
          TRADING LEDGER
        </p>
        <div className="w-1 h-1 rounded-full bg-grey-400" />
        <p className="text-[11px] text-yellow-500 leading-4 tracking-[0.33px]">
          Updated 10m ago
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
          <button
            type="button"
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#e7e7e7] bg-white px-2.5 py-2 body-xsmall-medium text-black lg:w-fit"
          >
            <Calendar className="text-grey-400" />
            This Month
            <ChevronDown className="text-grey-400" />
          </button>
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
