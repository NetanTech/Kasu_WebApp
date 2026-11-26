import Button from "@/app/components/ui/Button";

const rows = [
  { label: "Sales records", value: "333" },
  { label: "Expense records", value: "186" },
  { label: "Expenses needing review", value: "4", alert: true },
  { label: "Edits in audit history", value: "0" },
];

const DataQualityCard = () => (
  <section className="flex min-h-[345px] w-full flex-col gap-2.5 rounded-xl border border-grey-50 bg-white p-6">
    <div className="flex w-full flex-col gap-6">
      <h6 className="heading-5 text-black">Data quality</h6>

      <div className="flex w-full flex-col gap-6">
        {rows.map(({ label, value, alert }) => (
          <div key={label} className="flex items-center justify-between gap-3">
            <p className="body-medium-regular tracking-[-0.32px] text-grey-300">
              {label}
            </p>
            <p
              className={`body-large-medium tracking-[-0.36px] text-right ${alert ? "text-error-500" : "text-black"}`}
            >
              {value}
            </p>
          </div>
        ))}
      </div>

      <Button size="sm" variant="secondary" className="self-start">
        Review Now
      </Button>
    </div>
  </section>
);

export default DataQualityCard;
