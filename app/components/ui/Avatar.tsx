"use client";
import {
  forwardRef,
  useEffect,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { twMerge } from "tailwind-merge";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
export type AvatarStatus = "online" | "offline" | "verified";

type AvatarVariantProps =
  | {
      variant: "image";
      /** If missing or the image fails to load, the icon is shown. */
      src?: string;
      /** Accessible label for the avatar. */
      alt?: string;
    }
  | { variant: "icon" }
  | {
      variant: "name";
      /** First letter of the first and last word, e.g. "Olu Musa" -> "OM". Single name -> "O". */
      name: string;
    };

export type AvatarProps = {
  size: AvatarSize;
  /** Omit for no indicator. */
  status?: AvatarStatus;
} & AvatarVariantProps &
  Omit<HTMLAttributes<HTMLSpanElement>, "children">;

const cn = (...classes: Array<string | false | null | undefined>) =>
  twMerge(classes.filter(Boolean).join(" "));

const SIZES = {
  xs: {
    root: "size-6",
    icon: "size-3",
    text: "text-[10px] leading-[18px]",
    dot: "size-1.5",
    tick: "size-2.5",
  },
  sm: {
    root: "size-8",
    icon: "size-4",
    text: "text-sm leading-[1.45]",
    dot: "size-2",
    tick: "size-3",
  },
  md: {
    root: "size-10",
    icon: "size-5",
    text: "text-base leading-[1.45]",
    dot: "size-2.5",
    tick: "size-3.5",
  },
  lg: {
    root: "size-12",
    icon: "size-6",
    text: "text-lg leading-[1.45]",
    dot: "size-3",
    tick: "size-4",
  },
  xl: {
    root: "size-14",
    icon: "size-7",
    text: "text-lg leading-[1.45]",
    dot: "size-3.5",
    tick: "size-4.5",
  },
  "2xl": {
    root: "size-16",
    icon: "size-8",
    text: "text-xl leading-[1.2] tracking-[-0.02em]",
    dot: "size-4",
    tick: "size-5",
  },
} as const;

const STATUS_LABEL: Record<AvatarStatus, string> = {
  online: "online",
  offline: "offline",
  verified: "verified",
};

const getInitials = (name: string) => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "";
  const first = Array.from(parts[0])[0];
  const last = parts.length > 1 ? Array.from(parts[parts.length - 1])[0] : "";
  return (first + last).toUpperCase();
};

/* Swap these for your own icon components if you have them. */
const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="size-full">
    <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" />
    <path d="M12 14c-4.42 0-8 2.24-8 5v1a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1c0-2.76-3.58-5-8-5Z" />
  </svg>
);

const CheckIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-full"
  >
    <path d="M5 12.5 10 17.5 19 7.5" />
  </svg>
);

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>((props, ref) => {
  const { size, status, className, variant, ...rest } = props;

  // Pull variant-specific props out so they don't leak onto the DOM node.
  const src = variant === "image" ? (props as { src?: string }).src : undefined;
  const alt = variant === "image" ? (props as { alt?: string }).alt : undefined;
  const name =
    variant === "name" ? (props as { name: string }).name : undefined;
  delete (rest as Record<string, unknown>).src;
  delete (rest as Record<string, unknown>).alt;
  delete (rest as Record<string, unknown>).name;

  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);

  const s = SIZES[size];
  const showImage = variant === "image" && Boolean(src) && !failed;
  const showInitials = variant === "name" && Boolean(name && getInitials(name));
  const showIcon = !showImage && !showInitials;
  const bordered = showImage || showInitials;

  const label =
    (variant === "image" ? alt : variant === "name" ? name : undefined) ??
    "User";
  const ariaLabel = status ? `${label}, ${STATUS_LABEL[status]}` : label;

  let content: ReactNode;
  if (showImage) {
    content = (
      <img
        src={src}
        alt=""
        onError={() => setFailed(true)}
        className="size-full object-cover"
      />
    );
  } else if (showInitials) {
    content = (
      <span className={cn("font-semibold text-grey-900 select-none", s.text)}>
        {getInitials(name!)}
      </span>
    );
  } else {
    content = (
      <span aria-hidden="true" className={cn("inline-flex text-black", s.icon)}>
        <UserIcon />
      </span>
    );
  }

  return (
    <span
      ref={ref}
      role="img"
      aria-label={ariaLabel}
      className={cn("relative inline-flex shrink-0", s.root, className)}
      {...rest}
    >
      <span
        className={cn(
          "flex size-full items-center justify-center overflow-hidden rounded-full bg-blue-50",
          bordered && "border-[1.5px] border-white",
        )}
      >
        {content}
      </span>

      {/* Sibling of the circle so overflow-hidden doesn't clip it. */}
      {(status === "online" || status === "offline") && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute right-0 bottom-0 rounded-full border border-white",
            s.dot,
            status === "online" ? "bg-green-600" : "bg-grey-300",
          )}
        />
      )}

      {status === "verified" && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute right-0 bottom-0 inline-flex items-center justify-center rounded-full bg-[#1671D9] text-white",
            s.tick,
          )}
        >
          <span className="inline-flex size-[60%]">
            <CheckIcon />
          </span>
        </span>
      )}
    </span>
  );
});

Avatar.displayName = "Avatar";

export default Avatar;
