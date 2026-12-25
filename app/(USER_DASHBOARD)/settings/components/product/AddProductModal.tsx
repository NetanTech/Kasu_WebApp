"use client";

import { useState } from "react";

import { TickCircleMotion } from "@/app/components/svgs/motionsvgs";
import Button from "@/app/components/ui/Button";
import Modal from "@/app/components/ui/Modal";
import TextField from "@/app/components/ui/Textfield";
import { createProduct } from "@/app/lib/api/products";
import { recordStockCount } from "@/app/lib/api/inventory";

type Step = "form" | "success";

type ProductErrors = Partial<
  Record<"name" | "unit" | "sellingPrice" | "costPrice" | "openingStock", string>
>;

type ProductResult = {
  name: string;
  unit: string;
  sellingPrice: string;
  costPrice: string;
  openingStock: string;
};

type AddProductModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  persist?: boolean;
  onSaved?: () => void;
};

const isValidAmount = (value: string) =>
  /^\d+(\.\d{1,2})?$/.test(value.replace(/,/g, "").trim()) &&
  Number(value.replace(/,/g, "").trim()) > 0;

const isValidQuantity = (value: string) =>
  /^\d+(\.\d{1,4})?$/.test(value.replace(/,/g, "").trim());

const formatNaira = (value: string) => {
  const amount = Number(value.replace(/,/g, "").trim());

  return Number.isFinite(amount)
    ? `₦${amount.toLocaleString("en-US", { maximumFractionDigits: 2 })}`
    : `₦${value}`;
};

const localToday = () => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
};

const AddProductModal = ({
  open,
  onOpenChange,
  persist = false,
  onSaved,
}: AddProductModalProps) => {
  const [step, setStep] = useState<Step>("form");
  const [productName, setProductName] = useState("");
  const [unit, setUnit] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");
  const [costPrice, setCostPrice] = useState("");
  const [openingStock, setOpeningStock] = useState("");
  const [errors, setErrors] = useState<ProductErrors>({});
  const [result, setResult] = useState<ProductResult | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const resetForm = () => {
    setStep("form");
    setProductName("");
    setUnit("");
    setSellingPrice("");
    setCostPrice("");
    setOpeningStock("");
    setErrors({});
    setResult(null);
    setSaveError(null);
    setSaving(false);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    onOpenChange(nextOpen);
    if (!nextOpen) resetForm();
  };

  const clearError = (key: keyof ProductErrors) => {
    setErrors((prev) => {
      if (!prev[key]) return prev;

      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleSubmit = async () => {
    const nextErrors: ProductErrors = {};
    const trimmedName = productName.trim();
    const trimmedUnit = unit.trim();
    const trimmedSellingPrice = sellingPrice.trim();
    const trimmedCostPrice = costPrice.trim();
    const trimmedOpeningStock = openingStock.trim();

    if (!trimmedName) {
      nextErrors.name = "Product name is required.";
    }

    if (!persist) {
      if (!trimmedSellingPrice) {
        nextErrors.sellingPrice = "Selling price is required.";
      } else if (!isValidAmount(trimmedSellingPrice)) {
        nextErrors.sellingPrice = "Enter a valid selling price.";
      }

      if (!trimmedCostPrice) {
        nextErrors.costPrice = "Cost price is required.";
      } else if (!isValidAmount(trimmedCostPrice)) {
        nextErrors.costPrice = "Enter a valid cost price.";
      }

      if (!trimmedOpeningStock) {
        nextErrors.openingStock = "Opening stock is required.";
      } else if (!/^\d+$/.test(trimmedOpeningStock)) {
        nextErrors.openingStock = "Enter a whole number.";
      }
    } else if (trimmedOpeningStock && !isValidQuantity(trimmedOpeningStock)) {
      nextErrors.openingStock = "Enter a quantity of zero or more.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (persist) {
      setSaving(true);
      setSaveError(null);
      try {
        const created = await createProduct({
          name: trimmedName,
          unit: trimmedUnit || undefined,
        });
        if (trimmedOpeningStock) {
          await recordStockCount({
            counted_on: localToday(),
            product_id: created.id,
            counted_qty: trimmedOpeningStock.replace(/,/g, ""),
          });
        }
        setResult({
          name: created.name,
          unit: created.unit ?? trimmedUnit,
          sellingPrice: "",
          costPrice: "",
          openingStock: trimmedOpeningStock,
        });
        setStep("success");
        onSaved?.();
      } catch (err) {
        setSaveError(err instanceof Error ? err.message : "Could not add that product");
      } finally {
        setSaving(false);
      }
      return;
    }

    setResult({
      name: trimmedName,
      unit: trimmedUnit,
      sellingPrice: formatNaira(trimmedSellingPrice),
      costPrice: formatNaira(trimmedCostPrice),
      openingStock: trimmedOpeningStock,
    });
    setStep("success");
  };

  const summaryRows = result
    ? persist
      ? [
          { label: "Product", value: result.name },
          { label: "Unit", value: result.unit || "Not set" },
          {
            label: "Opening stock",
            value: result.openingStock || "Not counted",
          },
        ]
      : [
          { label: "Product", value: result.name },
          { label: "Selling price", value: result.sellingPrice },
          { label: "Cost price", value: result.costPrice },
          { label: "Opening stock", value: result.openingStock },
        ]
    : [];

  return (
    <Modal
      open={open}
      onOpenChange={handleOpenChange}
      hideHeader={step === "success"}
      showCloseButton={step === "form"}
      title={step === "success" ? "Product added" : "Add product"}
      className={step === "success" ? "sm:max-w-[470px]" : "sm:max-w-[482px]"}
      bodyClassName={step === "success" ? "px-6 py-6" : undefined}
      footer={
        step === "form" ? (
          <div className="flex w-full justify-end">
            <Button
              size="sm"
              variant="primary"
              isDisabled={saving}
              onClick={() => {
                void handleSubmit();
              }}
            >
              {saving ? "Adding..." : "Add product"}
            </Button>
          </div>
        ) : (
          <div className="flex w-full justify-end gap-1.5">
            <Button size="sm" variant="secondary" onClick={resetForm}>
              Add another
            </Button>
            <Button
              size="sm"
              variant="primary"
              onClick={() => handleOpenChange(false)}
            >
              Done
            </Button>
          </div>
        )
      }
    >
      {step === "form" ? (
        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            void handleSubmit();
          }}
        >
          <TextField
            label="Product name"
            placeholder="Rice"
            value={productName}
            onChange={(event) => {
              setProductName(event.target.value);
              clearError("name");
            }}
            error={errors.name}
          />

          {persist ? (
            <>
              <TextField
                label="Unit"
                placeholder="bag"
                value={unit}
                onChange={(event) => {
                  setUnit(event.target.value);
                  clearError("unit");
                }}
                error={errors.unit}
              />
              <TextField
                label="Opening stock"
                placeholder="60"
                inputMode="decimal"
                value={openingStock}
                onChange={(event) => {
                  setOpeningStock(event.target.value);
                  clearError("openingStock");
                }}
                error={errors.openingStock}
              />
              <p className="body-xsmall-regular text-grey-300">
                Selling and cost prices come from the sales and purchases you
                record.
              </p>
            </>
          ) : (
            <>
              <TextField
                label="Selling Price Per Unit (₦)"
                placeholder="89,462"
                inputMode="decimal"
                value={sellingPrice}
                onChange={(event) => {
                  setSellingPrice(event.target.value);
                  clearError("sellingPrice");
                }}
                error={errors.sellingPrice}
              />

              <TextField
                label="Cost Price Per Unit (₦)"
                placeholder="85,470"
                inputMode="decimal"
                value={costPrice}
                onChange={(event) => {
                  setCostPrice(event.target.value);
                  clearError("costPrice");
                }}
                error={errors.costPrice}
              />

              <TextField
                label="Opening Stock"
                placeholder="60"
                inputMode="numeric"
                value={openingStock}
                onChange={(event) => {
                  setOpeningStock(event.target.value);
                  clearError("openingStock");
                }}
                error={errors.openingStock}
              />
            </>
          )}

          {saveError ? (
            <p role="alert" className="body-xsmall-regular text-red-600">
              {saveError}
            </p>
          ) : null}
        </form>
      ) : result ? (
        <div className="flex flex-col gap-6">
          <div className="flex flex-col items-center gap-[15px]">
            <TickCircleMotion />
            <div className="flex flex-col items-center gap-1 text-center">
              <p className="body-medium-medium text-black">Product added</p>
              <p className="body-xsmall-regular max-w-[298px] text-grey-300">
                It now appears in your product list and is ready for sale.
              </p>
            </div>
          </div>

          <div className="rounded-lg bg-[#F9F9F9] p-6">
            <div className="flex flex-col gap-4">
              {summaryRows.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4"
                >
                  <span className="body-xsmall-regular text-grey-300">
                    {label}
                  </span>
                  <span className="body-xsmall-medium text-right text-black">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </Modal>
  );
};

export default AddProductModal;
