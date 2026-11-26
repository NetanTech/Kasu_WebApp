import DataTable from "@/app/components/ui/DataTable";
import { stockColumns, stockItems } from "./stockLevels.data";

const StockLevelCard = () => (
  <section
    aria-labelledby="stock-level-heading"
    className="flex w-full flex-col gap-4 rounded-xl border border-[#E7E7E7] bg-white p-4 sm:p-6"
  >
    <h2 id="stock-level-heading" className="heading-6 text-black">
      Stock level
    </h2>

    <DataTable
      ariaLabel="Stock level"
      columns={stockColumns}
      rows={stockItems}
      getRowKey={(item) => item.id}
      minWidth={1081}
      rowGap="gap-9"
      headerClassName="bg-blue-50"
    />
  </section>
);

export default StockLevelCard;
