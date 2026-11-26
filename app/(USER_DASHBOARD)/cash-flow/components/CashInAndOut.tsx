const CashInAndOut = () => {
  return (
    <div className="p-6 bg-white border border-grey-50 rounded-xl flex flex-col gap-5 w-full lg:col-span-3">
      <div className="flex flex-col ">
        <p className="body-large-medium text-black">Cash in and out</p>
      </div>

      {/* TODO: Chart */}

      <div className="p-4 bg-[#f9f9f9] rounded-lg">
        <p className="body-xsmall-regular text-grey-400">Bars: cash received. Line: cash spent.</p>
      </div>
    </div>
  );
};

export default CashInAndOut;
