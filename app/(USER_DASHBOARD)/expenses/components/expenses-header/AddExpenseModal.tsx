"use client";

import { Calendar, ChevronDown } from "@/app/components/svgs/svg";
import Button from "@/app/components/ui/Button";
import Checkbox from "@/app/components/ui/Checkbox";
import Modal from "@/app/components/ui/Modal";
import TextArea from "@/app/components/ui/Textarea";
import TextField from "@/app/components/ui/Textfield";

type AddExpenseModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const AddExpenseModal = ({ open, onOpenChange }: AddExpenseModalProps) => (
  <Modal
    title={<h4 className="font-medium text-black">Add Expense</h4>}
    open={open}
    onOpenChange={onOpenChange}
    footer={
      <div className="flex w-full justify-end">
        <Button size="sm" variant="primary">
          Record Expense
        </Button>
      </div>
    }
  >
    <form action="" className="flex flex-col gap-4">
      {/* Date */}
      <TextField label="Date" trailingIcon={<Calendar />} placeholder="04/11/2026" />
      {/* Amount */}
      <TextField label="Amount" placeholder="4,345" trailingIcon={<ChevronDown />} />

      {/* Type */}
      <TextField label="Type" placeholder="Business" />

      {/* Category */}
      <TextField label="Category" placeholder="Rent" />

      {/* Note */}
      <TextArea characterLength={200} label="Note" placeholder="Put a note in here" />

      <Checkbox
        label={
          <p className="text-grey-300 body-xxsmall-regular">Recurring expense</p>
        }
      />
    </form>
  </Modal>
);

export default AddExpenseModal;
