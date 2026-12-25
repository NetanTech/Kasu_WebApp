"use client";

import { FormEvent, useState } from "react";
import Button from "@/app/components/ui/Button";
import Modal from "@/app/components/ui/Modal";
import TextField from "@/app/components/ui/Textfield";
import { ApiError } from "@/app/lib/api/client";
import { createPurchase } from "@/app/lib/api/inventory";

type AddPurchaseModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated?: () => void;
};

function todayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

const AddPurchaseModal = ({ open, onOpenChange, onCreated }: AddPurchaseModalProps) => {
  const [occurredOn, setOccurredOn] = useState(todayIso);
  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [unit, setUnit] = useState("");
  const [amount, setAmount] = useState("");
  const [supplier, setSupplier] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reset = () => {
    setOccurredOn(todayIso());
    setProductName("");
    setQuantity("1");
    setUnit("");
    setAmount("");
    setSupplier("");
    setError(null);
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) reset();
    onOpenChange(next);
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    if (!productName.trim()) {
      setError("Enter a product name.");
      return;
    }
    const quantityNumber = Number(quantity);
    if (!Number.isFinite(quantityNumber) || quantityNumber <= 0) {
      setError("Enter a quantity greater than zero.");
      return;
    }
    const amountNumber = Number(amount);
    if (!Number.isFinite(amountNumber) || amountNumber <= 0) {
      setError("Enter a total amount greater than zero.");
      return;
    }

    setSaving(true);
    try {
      await createPurchase({
        occurred_on: occurredOn,
        amount: amountNumber.toFixed(2),
        quantity: String(quantityNumber),
        unit: unit.trim() || undefined,
        product_name: productName.trim(),
        supplier_name: supplier.trim() || undefined,
      });
      handleOpenChange(false);
      onCreated?.();
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Could not record the purchase. Try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      title={<h4 className="font-medium text-black">Add stock</h4>}
      open={open}
      onOpenChange={handleOpenChange}
      footer={
        <div className="flex w-full justify-end">
          <Button
            size="sm"
            variant="primary"
            type="submit"
            form="add-purchase-form"
            isDisabled={saving}
          >
            {saving ? "Saving…" : "Record purchase"}
          </Button>
        </div>
      }
    >
      <form id="add-purchase-form" onSubmit={onSubmit} className="flex flex-col gap-4">
        <TextField
          label="Date"
          type="date"
          value={occurredOn}
          onChange={(e) => setOccurredOn(e.target.value)}
          required
        />
        <TextField
          label="Product"
          placeholder="Rice"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          required
        />
        <TextField
          label="Quantity"
          placeholder="1"
          inputMode="decimal"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />
        <TextField
          label="Unit"
          placeholder="bag"
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
        />
        <TextField
          label="Total amount (₦)"
          placeholder="50000"
          inputMode="decimal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <TextField
          label="Supplier"
          placeholder="Ikeja Depot"
          value={supplier}
          onChange={(e) => setSupplier(e.target.value)}
        />
        {error ? (
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        ) : null}
      </form>
    </Modal>
  );
};

export default AddPurchaseModal;
