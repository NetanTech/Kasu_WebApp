"use client";

import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Dialog } from "@base-ui/react/dialog";
import { cn } from "cn";
import type { ReactNode } from "react";

export interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  /** Fixed bottom slot. Accepts any React node. */
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  showCloseButton?: boolean;
  /** Hide the default bordered header and render the title for screen readers only. */
  hideHeader?: boolean;
}

const Modal = ({
  open,
  onOpenChange,
  title,
  description,
  footer,
  children,
  className,
  bodyClassName,
  showCloseButton = true,
  hideHeader = false,
}: ModalProps) => (
  <Dialog.Root open={open} onOpenChange={(nextOpen) => onOpenChange(nextOpen)}>
    <Dialog.Portal>
      <Dialog.Backdrop
        data-slot="modal-overlay"
        className={cn(
          "fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] transition-opacity duration-200",
          "data-starting-style:opacity-0 data-ending-style:opacity-0",
        )}
      />

      <Dialog.Popup
        data-slot="modal-content"
        className={cn(
          "fixed z-50 flex w-full flex-col overflow-hidden bg-white text-black shadow-xl",
          "inset-x-0 bottom-0 max-h-[85dvh] rounded-t-2xl border-t border-[#E7E7E7]",
          "sm:inset-auto sm:left-1/2 sm:top-1/2 sm:w-[calc(100%-2rem)] sm:max-w-lg sm:max-h-[min(90dvh,40rem)] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-2xl sm:border",
          "transition-[transform,opacity] duration-200 ease-out",
          "data-starting-style:translate-y-full data-ending-style:translate-y-full",
          "sm:data-starting-style:-translate-y-1/2 sm:data-ending-style:-translate-y-1/2 sm:data-starting-style:scale-95 sm:data-ending-style:scale-95 sm:data-starting-style:opacity-0 sm:data-ending-style:opacity-0",
          className,
        )}
      >
        {hideHeader ? (
          <Dialog.Title className="sr-only">{title}</Dialog.Title>
        ) : (
          <header
            data-slot="modal-header"
            className="shrink-0 border-b border-[#E7E7E7] px-6 py-5 pr-14"
          >
            <div
              aria-hidden="true"
              className="mx-auto mb-4 h-1 w-10 rounded-full bg-grey-50 sm:hidden"
            />

            <Dialog.Title className="heading-6 text-black">{title}</Dialog.Title>
            {description ? (
              <Dialog.Description className="body-xsmall-regular mt-1 text-grey-300">
                {description}
              </Dialog.Description>
            ) : null}
          </header>
        )}

        <div
          data-slot="modal-body"
          className={cn(
            "min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-5",
            bodyClassName,
          )}
        >
          {children}
        </div>

        {footer ? (
          <footer
            data-slot="modal-footer"
            className="shrink-0 border-t border-[#E7E7E7] px-6 py-4"
          >
            {footer}
          </footer>
        ) : null}

        {showCloseButton ? (
          <Dialog.Close
            data-slot="modal-close"
            className="absolute right-4 top-4 inline-flex size-8 items-center justify-center rounded-lg text-grey-400 outline-none transition-colors hover:bg-grey-50 hover:text-black focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={1.8} />
            <span className="sr-only">Close</span>
          </Dialog.Close>
        ) : null}
      </Dialog.Popup>
    </Dialog.Portal>
  </Dialog.Root>
);

export { Modal };
export default Modal;
