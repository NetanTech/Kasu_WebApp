"use client";

import { FormEvent, useState } from "react";
import { Calendar } from "@/app/components/svgs/svg";
import Button from "@/app/components/ui/Button";
import Modal from "@/app/components/ui/Modal";
import TextArea from "@/app/components/ui/Textarea";
import TextField from "@/app/components/ui/Textfield";
import { ApiError } from "@/app/lib/api/client";
import { createExpense, type ExpenseKind } from "@/app/lib/api/expenses";

type AddExpenseModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated?: () => void;
};

const todayIso = () => new Date().toISOString().slice(0, 10);

const AddExpenseModal = ({ open, onOpenChange, onCreated }: AddExpenseModalProps) => {
  const [occurredOn, setOccurredOn] = useState(todayIso);
  const [amount, setAmount] = useState("");
  const [kind, setKind] = useState<ExpenseKind>("expense");
  const [category, setCategory] = useState("");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reset = () => {
    setOccurredOn(todayIso());
    setAmount("");
    setKind("expense");
    setCategory("");
    setNote("");
    setError(null);
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) reset();
    onOpenChange(next);
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    const amountNumber = Number(amount);
    if (!Number.isFinite(amountNumber) || amountNumber <= 0) {
      setError("Enter an amount greater than zero.");
      return;
    }

    setSaving(true);
    try {
      await createExpense({
        kind,
        occurred_on: occurredOn,
        amount: amountNumber.toFixed(2),
        category: category.trim() || undefined,
        description: note.trim() || undefined,
      });
      handleOpenChange(false);
      onCreated?.();
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Could not record the expense. Try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      title={<h4 className="font-medium text-black">Add Expense</h4>}
      open={open}
      onOpenChange={handleOpenChange}
      footer={
        <div className="flex w-full justify-end">
          <Button
            size="sm"
            variant="primary"
            type="submit"
            form="add-expense-form"
            isDisabled={saving}
          >
            {saving ? "Saving…" : "Record Expense"}
          </Button>
        </div>
      }
    >
      <form id="add-expense-form" onSubmit={onSubmit} className="flex flex-col gap-4">
        {error ? (
          <p role="alert" className="body-xxsmall-regular text-red-500">
            {error}
          </p>
        ) : null}

        <TextField
          label="Date"
          type="date"
          trailingIcon={<Calendar />}
          value={occurredOn}
          onChange={(e) => setOccurredOn(e.target.value)}
          required
        />
        <TextField
          label="Amount (₦)"
          placeholder="4345"
          inputMode="decimal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <label className="flex flex-col gap-1.5">
          <span className="body-xxsmall-medium text-grey-300">Type</span>
          <select
            value={kind}
            onChange={(e) => setKind(e.target.value as ExpenseKind)}
            className="h-10 rounded-md border border-grey-100 bg-white px-3 body-small-regular text-black"
          >
            <option value="expense">Business</option>
            <option value="personal_expense">Personal</option>
          </select>
        </label>

        <TextField
          label="Category"
          placeholder="Rent"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <TextArea
          characterLength={200}
          label="Note"
          placeholder="Put a note in here"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </form>
    </Modal>
  );
};

export default AddExpenseModal;
