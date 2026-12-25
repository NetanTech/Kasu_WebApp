"use client";

import { useEffect, useState } from "react";

import Button from "@/app/components/ui/Button";
import Modal from "@/app/components/ui/Modal";
import TextField from "@/app/components/ui/Textfield";
import { updateProduct, type Product } from "@/app/lib/api/products";

type EditProductModalProps = {
  product: Product | null;
  onOpenChange: (open: boolean) => void;
  onSaved: () => void;
};

const EditProductModal = ({
  product,
  onOpenChange,
  onSaved,
}: EditProductModalProps) => {
  const [name, setName] = useState("");
  const [unit, setUnit] = useState("");
  const [nameError, setNameError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setName(product?.name ?? "");
    setUnit(product?.unit ?? "");
    setNameError(null);
    setSaveError(null);
  }, [product]);

  const handleSave = async () => {
    if (!product) return;
    const trimmedName = name.trim();
    if (!trimmedName) {
      setNameError("Product name is required.");
      return;
    }
    setSaving(true);
    setSaveError(null);
    try {
      await updateProduct(product.id, {
        name: trimmedName,
        unit: unit.trim() || null,
      });
      onSaved();
      onOpenChange(false);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Could not save that product");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={product != null}
      onOpenChange={onOpenChange}
      title="Edit product"
      className="sm:max-w-[482px]"
      footer={
        <div className="flex w-full justify-end">
          <Button
            size="sm"
            variant="primary"
            isDisabled={saving}
            onClick={() => {
              void handleSave();
            }}
          >
            {saving ? "Saving..." : "Save product"}
          </Button>
        </div>
      }
    >
      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          void handleSave();
        }}
      >
        <TextField
          label="Product name"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            setNameError(null);
          }}
          error={nameError ?? undefined}
        />
        <TextField
          label="Unit"
          placeholder="bag"
          value={unit}
          onChange={(event) => setUnit(event.target.value)}
        />
        {saveError ? (
          <p role="alert" className="body-xsmall-regular text-red-600">
            {saveError}
          </p>
        ) : null}
      </form>
    </Modal>
  );
};

export default EditProductModal;
