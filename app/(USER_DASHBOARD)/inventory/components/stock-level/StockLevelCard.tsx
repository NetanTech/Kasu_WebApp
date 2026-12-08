import { Boxes } from "lucide-react";
import DataTable from "@/app/components/ui/DataTable";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import type { DataState } from "@/app/components/ui/states";
import { stockColumns, stockItems } from "./stockLevels.data";

type StockLevelCardProps = {
  state?: DataState;
};

const StockLevelCard = ({ state = "default" }: StockLevelCardProps) => (
  <section
    aria-labelledby="stock-level-heading"
    aria-busy={state === "loading"}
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
      state={state}
      emptyState={
        <EmptyState
          icon={Boxes}
          title="No stock recorded"
          description="Add products or record a purchase to start tracking stock levels."
        />
      }
      errorState={<ErrorState description="We couldn't load your stock levels." />}
    />
  </section>
);

export default StockLevelCard;
