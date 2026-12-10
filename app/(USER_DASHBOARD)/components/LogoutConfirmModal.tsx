"use client";

import { LogOutIcon } from "@/app/components/svgs/svg";
import Button from "@/app/components/ui/Button";
import Modal from "@/app/components/ui/Modal";

type LogoutConfirmModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
};

const LogoutConfirmModal = ({
  open,
  onOpenChange,
  onConfirm,
}: LogoutConfirmModalProps) => (
  <Modal
    open={open}
    onOpenChange={onOpenChange}
    title="Log out of KASU?"
    hideHeader
    showCloseButton={false}
    className="sm:max-w-[26rem]"
    bodyClassName="px-6 pb-6 pt-8"
    footer={
      <div className="flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button
          size="sm"
          variant="secondary"
          className="w-full sm:w-auto"
          onClick={() => onOpenChange(false)}
        >
          Cancel
        </Button>
        <Button
          size="sm"
          variant="danger"
          className="w-full sm:w-auto"
          onClick={onConfirm}
        >
          Log out
        </Button>
      </div>
    }
  >
    <div className="flex flex-col items-center gap-4 text-center">
      <span
        aria-hidden="true"
        className="flex size-12 items-center justify-center rounded-full bg-error-50 text-error-500"
      >
        <LogOutIcon className="size-5" />
      </span>

      <div className="flex flex-col gap-1">
        <p className="body-large-medium text-black">Log out of KASU?</p>
        <p className="body-xsmall-regular text-grey-300">
          You&apos;ll need to sign in again to get back to your workspace.
        </p>
      </div>
    </div>
  </Modal>
);

export default LogoutConfirmModal;
