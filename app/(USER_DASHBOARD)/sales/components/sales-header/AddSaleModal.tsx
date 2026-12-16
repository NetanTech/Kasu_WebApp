"use client";

import { FormEvent, useMemo, useState } from "react";
import { Calendar } from "@/app/components/svgs/svg";
import Button from "@/app/components/ui/Button";
import Modal from "@/app/components/ui/Modal";
import TextField from "@/app/components/ui/Textfield";
import { ApiError } from "@/app/lib/api/client";
import { createSale, type Settlement } from "@/app/lib/api/transactions";
import { formatNaira } from "@/lib/formatters";

type AddSaleModalProps = {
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

const AddSaleModal = ({ open, onOpenChange, onCreated }: AddSaleModalProps) => {
  const [occurredOn, setOccurredOn] = useState(todayIso);
  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [amount, setAmount] = useState("");
  const [customer, setCustomer] = useState("");
  const [settlement, setSettlement] = useState<Settlement>("paid");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const totalLabel = useMemo(() => {
    const n = Number(amount);
    if (!Number.isFinite(n) || n <= 0) return "—";
    return formatNaira(n);
  }, [amount]);

  const reset = () => {
    setOccurredOn(todayIso());
    setProductName("");
    setQuantity("1");
    setAmount("");
    setCustomer("");
    setSettlement("paid");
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
    const amountNumber = Number(amount);
    if (!Number.isFinite(amountNumber) || amountNumber <= 0) {
      setError("Enter a total amount greater than zero.");
      return;
    }

    setSaving(true);
    try {
      await createSale({
        occurred_on: occurredOn,
        amount: amountNumber.toFixed(2),
        quantity: quantity.trim() || undefined,
        product_name: productName.trim(),
        counterparty_name: customer.trim() || undefined,
        settlement,
      });
      handleOpenChange(false);
      onCreated?.();
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Could not record the sale. Try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      title={<h4 className="font-medium text-black">Add sale</h4>}
      open={open}
      onOpenChange={handleOpenChange}
      footer={
        <div className="flex w-full justify-end">
          <Button
            size="sm"
            variant="primary"
            type="submit"
            form="add-sale-form"
            isDisabled={saving}
          >
            {saving ? "Saving…" : "Record Sale"}
          </Button>
        </div>
      }
    >
      <form id="add-sale-form" onSubmit={onSubmit} className="flex flex-col gap-4">
        <TextField
          label="Date"
          type="date"
          trailingIcon={<Calendar />}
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
          label="Customer"
          placeholder="Mr Chidi"
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
        />
        <label className="flex flex-col gap-1.5">
          <span className="body-small-medium text-black">Payment</span>
          <select
            className="min-h-11 rounded-xl border border-[#E7E7E7] bg-white px-3 body-small-regular text-black"
            value={settlement}
            onChange={(e) => setSettlement(e.target.value as Settlement)}
          >
            <option value="paid">Paid now</option>
            <option value="credit">On credit</option>
          </select>
        </label>

        <div className="rounded-[10px] bg-grey-50 p-4">
          <p className="body-small-regular">
            Total <span className="body-small-medium">{totalLabel}</span>.
          </p>
        </div>

        {error ? (
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        ) : null}
      </form>
    </Modal>
  );
};

export default AddSaleModal;
