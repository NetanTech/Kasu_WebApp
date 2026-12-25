import { Calendar, ChevronDown } from "@/app/components/svgs/svg";

const CashFlowHeader = () => (
  <div className="flex flex-col lg:flex-row lg:items-center items-start gap-3 justify-between w-full">
    <div className="flex flex-col gap-1.5 items-start">
      <h5 className="text-black font-semibold">Cash flow</h5>
      <p className="body-xsmall-medium text-grey-300">
        Profit is not the same as cash. See what is really in hand
      </p>
    </div>

    <div className="flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:w-fit lg:gap-6">
      <button
        type="button"
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#e7e7e7] bg-white px-2.5 py-2 body-xsmall-medium text-black lg:w-fit"
      >
        <Calendar className="text-grey-400" />
        This Month ({new Date().toLocaleDateString("en-GB", { month: "long" })})
        <ChevronDown className="text-grey-400" />
      </button>
    </div>
  </div>
);

export default CashFlowHeader;
