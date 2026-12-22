"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, ChevronDown } from "@/app/components/svgs/svg";
import { currentMonthLabel } from "@/lib/formatters";
import { TickCircleMotion } from "@/app/components/svgs/motionsvgs";
import Button from "@/app/components/ui/Button";
import Modal from "@/app/components/ui/Modal";
import Select from "@/app/components/ui/Select";
import TextField from "@/app/components/ui/Textfield";
import { Plus } from "lucide-react";

type Step = "form" | "success";

interface CustomerResult {
  name: string;
  phone: string;
  customerType: string;
}

const customerTypeOptions = [
  { value: "retail", label: "Retail" },
  { value: "wholesale", label: "Wholesale" },
];

const getCustomerTypeLabel = (value: string) =>
  customerTypeOptions.find((option) => option.value === value)?.label ?? value;

const isValidPhone = (phone: string) => {
  const digits = phone.replace(/\D/g, "");
  return /^[+\d\s()-]+$/.test(phone) && digits.length >= 10;
};

const CustomersHeader = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("form");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [customerType, setCustomerType] = useState("retail");
  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    customerType?: string;
  }>({});
  const [result, setResult] = useState<CustomerResult | null>(null);

  const resetForm = () => {
    setStep("form");
    setName("");
    setPhone("");
    setCustomerType("retail");
    setErrors({});
    setResult(null);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) resetForm();
  };

  const handleSubmit = () => {
    const nextErrors: {
      name?: string;
      phone?: string;
      customerType?: string;
    } = {};
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      nextErrors.name = "Customer name is required.";
    }

    if (trimmedPhone && !isValidPhone(trimmedPhone)) {
      nextErrors.phone = "Enter a valid phone number.";
    }

    if (!customerType) {
      nextErrors.customerType = "Select a customer type.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setResult({
      name: trimmedName,
      phone: trimmedPhone,
      customerType: getCustomerTypeLabel(customerType),
    });
    setStep("success");
  };

  const handleRecordSale = () => {
    handleOpenChange(false);
    router.push("/sales");
  };

  return (
    <>
      <div className="flex flex-col lg:flex-row lg:items-center items-start gap-3 justify-between w-full">
        <div className="flex flex-col gap-1.5 items-start">
          <h5 className="text-black font-semibold">Customers</h5>
          <p className="body-xsmall-medium text-grey-300">
            Who buys from you, who owes you, and who to talk to.
          </p>
        </div>

        <div className="flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:w-fit lg:gap-6">
          <button className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#e7e7e7] bg-white px-2.5 py-2 body-xsmall-medium text-black lg:w-fit">
            <Calendar className="text-grey-400" />
            {currentMonthLabel()}
            <ChevronDown className="text-grey-400" />
          </button>
          <Button
            variant="primary"
            size="sm"
            className="w-full lg:w-fit"
            leadingIcon={<Plus />}
            onClick={() => setOpen(true)}
          >
            Add Customer
          </Button>
        </div>
      </div>

      <Modal
        open={open}
        onOpenChange={handleOpenChange}
        hideHeader={step === "success"}
        showCloseButton={step === "form"}
        title={step === "success" ? "Customer added" : "Add customer"}
        className={step === "success" ? "sm:max-w-[470px]" : "sm:max-w-[482px]"}
        bodyClassName={step === "success" ? "px-6 py-6" : undefined}
        footer={
          step === "form" ? (
            <div className="flex w-full justify-end">
              <Button size="sm" variant="primary" onClick={handleSubmit}>
                Add customer
              </Button>
            </div>
          ) : (
            <div className="flex w-full justify-end gap-1.5">
              <Button size="sm" variant="secondary" onClick={handleRecordSale}>
                Record a sale
              </Button>
              <Button size="sm" variant="primary" onClick={() => handleOpenChange(false)}>
                Done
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
            <TextField
              label="Name"
              placeholder="E.g Mama tola"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              error={errors.name}
            />
            <TextField
              label="Phone (optional)"
              placeholder="08123456789"
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
              error={errors.phone}
            />
            <Select
              label="Type of customer"
              options={customerTypeOptions}
              value={customerType}
              onChange={(value) => {
                setCustomerType(value);
                if (errors.customerType)
                  setErrors((prev) => ({ ...prev, customerType: undefined }));
              }}
              error={errors.customerType}
            />
          </form>
        ) : result ? (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col items-center gap-[15px]">
              <TickCircleMotion />
              <div className="flex flex-col items-center gap-1 text-center">
                <p className="body-medium-medium text-black">Customer added</p>
                <p className="body-xsmall-regular max-w-[298px] text-grey-300">
                  They now appear in your customer list and in Record sale.
                </p>
              </div>
            </div>

            <div className="rounded-lg bg-[#F9F9F9] p-6">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="body-xsmall-regular text-grey-300">Name</span>
                  <span className="body-xsmall-medium text-right text-black">
                    {result.name}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="body-xsmall-regular text-grey-300">Type</span>
                  <span className="body-xsmall-medium text-black">
                    {result.customerType}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="body-xsmall-regular text-grey-300">Phone</span>
                  <span className="body-xsmall-medium text-black">
                    {result.phone || "—"}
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

export default CustomersHeader;
