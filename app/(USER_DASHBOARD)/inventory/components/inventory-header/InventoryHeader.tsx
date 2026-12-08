"use client";

import { useMemo, useState } from "react";
import { Calendar, ChevronDown } from "@/app/components/svgs/svg";
import { TickCircleMotion } from "@/app/components/svgs/motionsvgs";
import Button from "@/app/components/ui/Button";
import Modal from "@/app/components/ui/Modal";
import Select from "@/app/components/ui/Select";
import TextField from "@/app/components/ui/Textfield";
import { Plus } from "lucide-react";
import { stockItems } from "../stock-level/stockLevels.data";

type Step = "form" | "result";

interface CountResult {
  product: string;
  previousCount: number;
  counted: number;
  unit: string;
}

const parseOnHand = (onHand: string): { count: number; unit: string } => {
  const match = onHand.trim().match(/^(-?\d+(?:[.,]\d+)?)\s*(.*)$/);
  if (!match) return { count: 0, unit: "units" };
  return {
    count: Number(match[1].replace(/,/g, "")),
    unit: match[2].trim() || "units",
  };
};

const formatUnits = (count: number, unit: string) => `${count} ${unit}`;

const InventoryHeader = () => {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("form");
  const [productId, setProductId] = useState("");
  const [countedQuantity, setCountedQuantity] = useState("");
  const [errors, setErrors] = useState<{
    product?: string;
    countedQuantity?: string;
  }>({});
  const [result, setResult] = useState<CountResult | null>(null);

  const productOptions = useMemo(
    () => stockItems.map((item) => ({ value: item.id, label: item.product })),
    [],
  );

  const resetForm = () => {
    setStep("form");
    setProductId("");
    setCountedQuantity("");
    setErrors({});
    setResult(null);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) resetForm();
  };

  const handleSubmit = () => {
    const nextErrors: { product?: string; countedQuantity?: string } = {};
    const selectedItem = stockItems.find((item) => item.id === productId);
    const rawQuantity = countedQuantity.trim();

    if (!selectedItem) {
      nextErrors.product = "Select a product to count.";
    }

    if (!rawQuantity) {
      nextErrors.countedQuantity = "Enter the counted quantity.";
    } else if (!/^\d+$/.test(rawQuantity)) {
      nextErrors.countedQuantity = "Enter a whole number.";
    } else if (Number(rawQuantity) < 0) {
      nextErrors.countedQuantity = "Quantity cannot be negative.";
    }

    setErrors(nextErrors);
    if (nextErrors.product || nextErrors.countedQuantity || !selectedItem) return;

    const counted = Number(rawQuantity);
    const { count: previousCount, unit } = parseOnHand(selectedItem.onHand);

    setResult({
      product: selectedItem.product,
      previousCount,
      counted,
      unit,
    });
    setStep("result");
  };

  const difference = result ? result.counted - result.previousCount : 0;
  const differenceLabel =
    !result || difference === 0
      ? "None"
      : `${difference > 0 ? "+" : ""}${difference} ${result.unit}`;
  const resultTitle =
    !result || difference === 0 ? "Count matches" : "Count recorded";

  return (
    <>
      <div className="flex flex-col lg:flex-row lg:items-center items-start gap-3 justify-between w-full">
        <div className="flex flex-col gap-1.5 items-start">
          <h5 className="text-black font-semibold">Inventory</h5>
          <p className="body-xsmall-medium text-grey-300">
            Stock on hand, how long it will last, and what to buy next.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 lg:w-fit lg:flex-row lg:items-center lg:gap-6">
          <button className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#e7e7e7] bg-white px-2.5 py-2 body-xsmall-medium text-black lg:w-fit">
            <Calendar className="text-grey-400" />
            This Month (October)
            <ChevronDown className="text-grey-400" />
          </button>
          <div className="flex w-full gap-3 lg:w-auto">
            <Button
              size="sm"
              variant="primary"
              className="flex-1 lg:w-fit bg-white border border-[#e7e7e7] hover:backdrop-blur-sm hover:bg-white/50 hover:text-white focus-within:text-white text-blue-700"
              onClick={() => setOpen(true)}
            >
              Count Stock
            </Button>
            <Button
              variant="primary"
              size="sm"
              className="flex-1 lg:w-fit"
              leadingIcon={<Plus />}
            >
              Add Stock
            </Button>
          </div>
        </div>
      </div>

      <Modal
        open={open}
        onOpenChange={handleOpenChange}
        hideHeader={step === "result"}
        showCloseButton={step === "form"}
        title={step === "result" ? resultTitle : "Count stock"}
        description={
          step === "form"
            ? "Enter what you physically counted. KASU records the difference as an adjustment."
            : undefined
        }
        className={step === "result" ? "sm:max-w-[470px]" : "sm:max-w-[482px]"}
        bodyClassName={step === "result" ? "px-6 py-6" : undefined}
        footer={
          step === "form" ? (
            <div className="flex w-full justify-end">
              <Button size="sm" variant="primary" onClick={handleSubmit}>
                Save count
              </Button>
            </div>
          ) : (
            <div className="flex w-full justify-end gap-1.5">
              <Button size="sm" variant="secondary" onClick={resetForm}>
                Count another
              </Button>
              <Button size="sm" variant="primary" onClick={() => handleOpenChange(false)}>
                Save count
              </Button>
            </div>
          )
        }
      >
        {step === "form" ? (
          <form
            className="flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
          >
            <Select
              label="Product"
              placeholder="Select a product"
              options={productOptions}
              value={productId}
              onChange={(value) => {
                setProductId(value);
                if (errors.product)
                  setErrors((prev) => ({ ...prev, product: undefined }));
              }}
              error={errors.product}
            />
            <TextField
              label="Counted quantity"
              placeholder="60"
              inputMode="numeric"
              value={countedQuantity}
              onChange={(e) => {
                setCountedQuantity(e.target.value);
                if (errors.countedQuantity)
                  setErrors((prev) => ({ ...prev, countedQuantity: undefined }));
              }}
              error={errors.countedQuantity}
            />
          </form>
        ) : result ? (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col items-center gap-[15px]">
              <TickCircleMotion />
              <div className="flex flex-col items-center gap-1 text-center">
                <p className="body-medium-medium text-black">{resultTitle}</p>
                <p className="body-xsmall-regular max-w-[298px] text-grey-300">
                  Enter what you physically counted. KASU records the difference
                  as an adjustment.
                </p>
              </div>
            </div>

            <div className="rounded-lg bg-[#F9F9F9] p-6">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="body-xsmall-regular text-grey-300">Product</span>
                  <span className="body-xsmall-medium text-right text-black">
                    {result.product}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="body-xsmall-regular text-grey-300">
                    Previous count
                  </span>
                  <span className="body-xsmall-medium text-black">
                    {formatUnits(result.previousCount, result.unit)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="body-xsmall-regular text-grey-300">Counted</span>
                  <span className="body-xsmall-medium text-black">
                    {formatUnits(result.counted, result.unit)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="body-xsmall-regular text-grey-300">Difference</span>
                  <span className="body-xsmall-medium text-black">
                    {differenceLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </>
  );
};

export default InventoryHeader;
