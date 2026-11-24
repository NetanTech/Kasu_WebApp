import { Calendar, ChevronDown } from "@/app/components/svgs/svg";
import Button from "@/app/components/ui/Button";

const ReportsHeader = () => (
  <div className="flex items-center justify-between w-full">
    <div className="flex flex-col gap-1.5 items-start">
      <h5 className="text-black font-semibold">Reports</h5>
      <p className="body-xsmall-medium text-grey-300">
        Your weekly brief and a profit statement.
      </p>
    </div>

    <div className="flex items-center gap-6">
      <button
        type="button"
        className="flex items-center gap-2 px-2.5 py-2 bg-white border border-[#e7e7e7] body-xsmall-medium text-black rounded-xl"
      >
        <Calendar className="text-grey-400" />
        This Month (October)
        <ChevronDown className="text-grey-400" />
      </button>

      <Button
        size="sm"
        variant="secondary"
        className="border-blue-100 text-blue-700"
      >
        Print
      </Button>
    </div>
  </div>
);

export default ReportsHeader;
