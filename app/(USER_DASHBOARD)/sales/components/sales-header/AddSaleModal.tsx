"use client";

import { Calendar, ChevronDown } from "@/app/components/svgs/svg";
import Button from "@/app/components/ui/Button";
import Modal from "@/app/components/ui/Modal";
import TextField from "@/app/components/ui/Textfield";

type AddSaleModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const AddSaleModal = ({ open, onOpenChange }: AddSaleModalProps) => (
  <Modal
    title={<h4 className="font-medium text-black">Add sale</h4>}
    open={open}
    onOpenChange={onOpenChange}
    footer={
      <div className="flex w-full justify-end">
        <Button size="sm" variant="primary">
          Record Sale
        </Button>
      </div>
    }
  >
    <form action="" className="flex flex-col gap-4">
      {/* Date */}
      <TextField label="Date" trailingIcon={<Calendar />} placeholder="04/11/2026" />
      {/* Product */}
      <TextField label="Product" placeholder="Rice" trailingIcon={<ChevronDown />} />

      {/* Qunatity */}
      <TextField label="Price Per Unit (₦)" placeholder="1" />

      {/* Customer */}
      <TextField label="Customer" placeholder="Mr Chidi" />

      {/* Payment */}
      <TextField label="Payment" placeholder="Paid now" />

      <div className="bg-grey-50 p-4 rounded-[10px]">
        <p className="body-small-regular">
          Total <span className="body-small-medium">₦89,462</span>. Estimated
          gross profit ₦3,992 (4% margin).
        </p>
      </div>
    </form>
  </Modal>
);

export default AddSaleModal;
