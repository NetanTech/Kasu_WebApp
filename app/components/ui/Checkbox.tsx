"use client";

import {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { twMerge } from "tailwind-merge";

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /** Any React node shown beside the box. Clicking it toggles the checkbox. */
  label?: ReactNode;
  /** Disables the checkbox. Native `disabled` is respected as well. */
  isDisabled?: boolean;
  /** Shows the mixed state with a dash instead of a tick. */
  indeterminate?: boolean;
  /** Classes for the outer `<label>` row. */
  containerClassName?: string;
  /** Classes for the label content. */
  labelClassName?: string;
  /** Classes for the 20px visual box. */
  className?: string;
}

const cn = (...classes: Array<string | false | null | undefined>) =>
  twMerge(classes.filter(Boolean).join(" "));

const BOX_BASE = [
  "relative inline-flex size-5 shrink-0 items-center justify-center",
  "rounded-none border border-[#e7e7e7] bg-white",
  "transition-colors duration-150 motion-reduce:transition-none",
  "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-500",
  "peer-disabled:opacity-50",
].join(" ");

// pathLength={1} normalizes the path, so a 1 -> 0 dash offset draws the mark.
const MARK = [
  "[stroke-dasharray:1] [stroke-dashoffset:var(--mark-offset)]",
  "transition-[stroke-dashoffset] duration-200 ease-out motion-reduce:transition-none",
].join(" ");

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      id: idProp,
      label,
      isDisabled = false,
      disabled,
      indeterminate = false,
      containerClassName,
      labelClassName,
      className,
      ...rest
    },
    ref,
  ) => {
    const autoId = useId();
    const id = idProp ?? autoId;
    const inputRef = useRef<HTMLInputElement>(null);
    useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    useEffect(() => {
      if (inputRef.current) {
        inputRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate]);

    const isFieldDisabled = isDisabled || disabled;

    return (
      <label
        htmlFor={id}
        className={cn(
          "group inline-flex w-fit items-center gap-2.5 font-dm-sans",
          isFieldDisabled ? "cursor-not-allowed" : "cursor-pointer",
          containerClassName,
        )}
      >
        <span className="relative inline-flex size-5 shrink-0">
          <input
            {...rest}
            ref={inputRef}
            id={id}
            type="checkbox"
            disabled={isFieldDisabled}
            className="peer absolute border inset-0 z-10 m-0 size-full opacity-0"
          />

          <span
            aria-hidden="true"
            className={cn(
              BOX_BASE,
              "[--mark-offset:1]",
              !isFieldDisabled && "group-hover:border-blue-300",
              !indeterminate &&
                "peer-checked:[--mark-offset:0] peer-checked:border-blue-500 peer-checked:bg-blue-500",
              "peer-indeterminate:[--mark-offset:0] peer-indeterminate:border-blue-500 peer-indeterminate:bg-blue-500",
              className,
            )}
          >
            <svg viewBox="0 0 20 20" className="size-5">
              <path
                d={
                  indeterminate ? "M5 10h10" : "M4.3 10.5 8.2 14.3 15.8 6"
                }
                pathLength={1}
                fill="none"
                stroke="white"
                strokeWidth={1.75}
                strokeLinecap="round"
                strokeLinejoin="round"
                className={MARK}
              />
            </svg>
          </span>
        </span>

        {label && (
          <span
            className={cn(
              "body-small-regular text-grey-500",
              isFieldDisabled && "text-grey-100",
              labelClassName,
            )}
          >
            {label}
          </span>
        )}
      </label>
    );
  },
);

Checkbox.displayName = "Checkbox";

export default Checkbox;
