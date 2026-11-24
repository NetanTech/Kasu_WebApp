import React from "react";

export function DashbaordCircle({
  size = "24",
  className,
  props,
}: {
  size?: string;
  className?: string;
  props?: React.SVGProps<SVGSVGElement>;
}) {
  return (
    <svg
      className={className}
      width={ size }
      height={ size }
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M22 6.25C22 8.59721 20.0972 10.5 17.75 10.5C15.4028 10.5 13.5 8.59721 13.5 6.25C13.5 3.90279 15.4028 2 17.75 2C20.0972 2 22 3.90279 22 6.25ZM10.5 6.25C10.5 8.59721 8.59721 10.5 6.25 10.5C3.90279 10.5 2 8.59721 2 6.25C2 3.90279 3.90279 2 6.25 2C8.59721 2 10.5 3.90279 10.5 6.25ZM22 17.75C22 20.0972 20.0972 22 17.75 22C15.4028 22 13.5 20.0972 13.5 17.75C13.5 15.4028 15.4028 13.5 17.75 13.5C20.0972 13.5 22 15.4028 22 17.75ZM10.5 17.75C10.5 20.0972 8.59721 22 6.25 22C3.90279 22 2 20.0972 2 17.75C2 15.4028 3.90279 13.5 6.25 13.5C8.59721 13.5 10.5 15.4028 10.5 17.75Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </svg>
  );
}

export function AiBrain({
  size = "24",
  className,
  props,
}: {
  size?: string;
  className?: string;
  props?: React.SVGProps<SVGSVGElement>;
}) {
  return (
    <svg
      width={ size }
      height={ size }
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M7.00062 4.5C6.46862 4.49985 5.94614 4.64117 5.48676 4.90948C5.02737 5.17778 4.64759 5.56343 4.38636 6.02687C4.12512 6.49032 3.99182 7.0149 4.00013 7.54684C4.00843 8.07877 4.15804 8.59894 4.43362 9.054C3.74916 9.18625 3.1321 9.55267 2.68837 10.0903C2.24465 10.628 2.00195 11.3034 2.00195 12.0005C2.00195 12.6976 2.24465 13.373 2.68837 13.9107C3.1321 14.4483 3.74916 14.8147 4.43362 14.947M12.0006 19.5V4.5C12.0006 3.83696 11.7372 3.20107 11.2684 2.73223C10.7995 2.26339 10.1637 2 9.50062 2C8.83758 2 8.2017 2.26339 7.73285 2.73223C7.26401 3.20107 7.00062 3.83696 7.00062 4.5M7.00062 4.5C7.00062 5.318 7.39362 6.044 8.00062 6.5M6.00062 13.67C5.34629 13.9016 4.7925 14.3529 4.43362 14.947C4.1583 15.402 4.0089 15.9221 4.00072 16.4539C3.99255 16.9857 4.12589 17.5101 4.3871 17.9734C4.6483 18.4367 5.02798 18.8222 5.48722 19.0904C5.94647 19.3587 6.46877 19.5 7.00062 19.5C7.00062 20.163 7.26401 20.7989 7.73285 21.2678C8.2017 21.7366 8.83758 22 9.50062 22C10.1637 22 10.7995 21.7366 11.2684 21.2678C11.7372 20.7989 12.0006 20.163 12.0006 19.5M18.0006 10.329C18.6546 10.0979 19.2084 9.64738 19.5676 9.054C19.8432 8.59894 19.9928 8.07877 20.0011 7.54684C20.0094 7.0149 19.8761 6.49032 19.6149 6.02687C19.3537 5.56343 18.9739 5.17778 18.5145 4.90948C18.0551 4.64117 17.5326 4.49985 17.0006 4.5C17.0006 3.83696 16.7372 3.20107 16.2684 2.73223C15.7995 2.26339 15.1637 2 14.5006 2C13.8376 2 13.2017 2.26339 12.7329 2.73223C12.264 3.20107 12.0006 3.83696 12.0006 4.5M12.0006 19.5C12.0006 20.163 12.264 20.7989 12.7329 21.2678C13.2017 21.7366 13.8376 22 14.5006 22C15.1637 22 15.7995 21.7366 16.2684 21.2678C16.7372 20.7989 17.0006 20.163 17.0006 19.5M17.0006 19.5C17.5325 19.5 18.0548 19.3587 18.514 19.0904C18.9733 18.8222 19.3529 18.4367 19.6141 17.9734C19.8753 17.5101 20.0087 16.9857 20.0005 16.4539C19.9923 15.9221 19.8429 15.402 19.5676 14.947C20.2521 14.8147 20.8691 14.4483 21.3129 13.9107C21.7566 13.373 21.9993 12.6976 21.9993 12.0005C21.9993 11.3034 21.7566 10.628 21.3129 10.0903C20.8691 9.55267 20.2521 9.18625 19.5676 9.054M17.0006 19.5C17.0006 18.682 16.6076 17.956 16.0006 17.5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </svg>
  );
}

export function Messages({
  size = "24",
  className,
  props,
}: {
  size?: string;
  className?: string;
  props?: React.SVGProps<SVGSVGElement>;
}) {
  return (
    <svg
      width={ size }
      height={ size }
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M17.98 10.79V14.79C17.98 15.05 17.97 15.3 17.94 15.54C17.71 18.24 16.12 19.58 13.19 19.58H12.79C12.54 19.58 12.3 19.7 12.15 19.9L10.95 21.5C10.42 22.21 9.56 22.21 9.03 21.5L7.82999 19.9C7.69999 19.73 7.41 19.58 7.19 19.58H6.79001C3.60001 19.58 2 18.79 2 14.79V10.79C2 7.86001 3.35001 6.27001 6.04001 6.04001C6.28001 6.01001 6.53001 6 6.79001 6H13.19C16.38 6 17.98 7.60001 17.98 10.79Z"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M21.9791 6.79001V10.79C21.9791 13.73 20.6291 15.31 17.9391 15.54C17.9691 15.3 17.9791 15.05 17.9791 14.79V10.79C17.9791 7.60001 16.3791 6 13.1891 6H6.78906C6.52906 6 6.27906 6.01001 6.03906 6.04001C6.26906 3.35001 7.85906 2 10.7891 2H17.1891C20.3791 2 21.9791 3.60001 21.9791 6.79001Z"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M13.4955 13.25H13.5045"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M9.9955 13.25H10.0045"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M6.4955 13.25H6.5045"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </svg>
  );
}

export function MoneySend({
  size = "24",
  className,
  props,
}: {
  size?: string;
  className?: string;
  props?: React.SVGProps<SVGSVGElement>;
}) {
  return (
    <svg
      width={ size }
      height={ size }
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M9.5 13.7502C9.5 14.7202 10.25 15.5002 11.17 15.5002H13.05C13.85 15.5002 14.5 14.8202 14.5 13.9702C14.5 13.0602 14.1 12.7302 13.51 12.5202L10.5 11.4702C9.91 11.2602 9.51001 10.9402 9.51001 10.0202C9.51001 9.18023 10.16 8.49023 10.96 8.49023H12.84C13.76 8.49023 14.51 9.27023 14.51 10.2402"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M12 7.5V16.5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12C2 6.48 6.48 2 12 2"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M22 6V2H18"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M17 7L22 2"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </svg>
  );
}

export function DirectboxDefault({
  size = "24",
  className,
  props,
}: {
  size?: string;
  className?: string;
  props?: React.SVGProps<SVGSVGElement>;
}) {
  return (
    <svg
      width={ size }
      height={ size }
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M7 12C3 12 3 13.79 3 16V17C3 19.76 3 22 8 22H16C20 22 21 19.76 21 17V16C21 13.79 21 12 17 12C16 12 15.72 12.21 15.2 12.6L14.18 13.68C13 14.94 11 14.94 9.81 13.68L8.8 12.6C8.28 12.21 8 12 7 12Z"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M19 12V6C19 3.79 19 2 15 2H9C5 2 5 3.79 5 6V12"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </svg>
  );
}

export function Profile2User({
  size = "24",
  className,
  props,
}: {
  size?: string;
  className?: string;
  props?: React.SVGProps<SVGSVGElement>;
}) {
  return (
    <svg
      width={ size }
      height={ size }
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M9.16055 10.87C9.06055 10.86 8.94055 10.86 8.83055 10.87C6.45055 10.79 4.56055 8.84 4.56055 6.44C4.56055 3.99 6.54055 2 9.00055 2C11.4505 2 13.4405 3.99 13.4405 6.44C13.4305 8.84 11.5405 10.79 9.16055 10.87Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M16.4093 4C18.3493 4 19.9093 5.57 19.9093 7.5C19.9093 9.39 18.4093 10.93 16.5393 11C16.4593 10.99 16.3693 10.99 16.2793 11"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M4.1607 14.56C1.7407 16.18 1.7407 18.82 4.1607 20.43C6.9107 22.27 11.4207 22.27 14.1707 20.43C16.5907 18.81 16.5907 16.17 14.1707 14.56C11.4307 12.73 6.9207 12.73 4.1607 14.56Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M18.3398 20C19.0598 19.85 19.7398 19.56 20.2998 19.13C21.8598 17.96 21.8598 16.03 20.2998 14.86C19.7498 14.44 19.0798 14.16 18.3698 14"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </svg>
  );
}

export function Cash2({
  size = "24",
  className,
  props,
}: {
  size?: string;
  className?: string;
  props?: React.SVGProps<SVGSVGElement>;
}) {
  return (
    <svg
      width={ size }
      height={ size }
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M2 21C3.333 21.622 5.083 22 7 22C8.917 22 10.668 21.622 12 21C13.332 20.378 15.083 20 17 20C18.917 20 20.668 20.378 22 21M5.5 11.5V11.509M18.5 9.492V9.502M12 18C10.668 18.622 8.917 19 7 19C5.934 19 4.92 18.883 4 18.673C3.409 18.537 3.113 18.47 2.759 18.189C2.52733 17.9907 2.33558 17.7501 2.194 17.48C2 17.073 2 16.677 2 15.886V5.114C2 4.129 3.04 3.453 4 3.673C4.92 3.883 5.934 4 7 4C8.917 4 10.668 3.622 12 3C13.332 2.378 15.083 2 17 2C18.066 2 19.08 2.117 20 2.327C20.591 2.463 20.887 2.531 21.241 2.811C21.443 2.971 21.695 3.287 21.806 3.52C22 3.928 22 4.323 22 5.114V15.886C22 16.871 20.96 17.547 20 17.327C19.08 17.117 18.066 17 17 17C15.083 17 13.332 17.378 12 18ZM14.5 10.5C14.5 11.163 14.2366 11.7989 13.7678 12.2678C13.2989 12.7366 12.663 13 12 13C11.337 13 10.7011 12.7366 10.2322 12.2678C9.76339 11.7989 9.5 11.163 9.5 10.5C9.5 9.83696 9.76339 9.20107 10.2322 8.73223C10.7011 8.26339 11.337 8 12 8C12.663 8 13.2989 8.26339 13.7678 8.73223C14.2366 9.20107 14.5 9.83696 14.5 10.5Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </svg>
  );
}

export function Note({
  size = "24",
  className,
  props,
}: {
  size?: string;
  className?: string;
  props?: React.SVGProps<SVGSVGElement>;
}) {
  return (
    <svg
      width={ size }
      height={ size }
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M20 8.25V18C20 21 18.21 22 16 22H8C5.79 22 4 21 4 18V8.25C4 5 5.79 4.25 8 4.25C8 4.87 8.24997 5.43 8.65997 5.84C9.06997 6.25 9.63 6.5 10.25 6.5H13.75C14.99 6.5 16 5.49 16 4.25C18.21 4.25 20 5 20 8.25Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M16 4.25C16 5.49 14.99 6.5 13.75 6.5H10.25C9.63 6.5 9.06997 6.25 8.65997 5.84C8.24997 5.43 8 4.87 8 4.25C8 3.01 9.01 2 10.25 2H13.75C14.37 2 14.93 2.25 15.34 2.66C15.75 3.07 16 3.63 16 4.25Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M8 13H12"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M8 17H16"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </svg>
  );
}

export function DatabaseSync({
  size = "24",
  className,
  props,
}: {
  size?: string;
  className?: string;
  props?: React.SVGProps<SVGSVGElement>;
}) {
  return (
    <svg
      className={className}
      width={ size }
      height={ size }
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M13 17L14.023 17.594C14.537 15.728 16.511 14.62 18.432 15.12C18.8956 15.2385 19.3308 15.4488 19.7117 15.7384C20.0927 16.028 20.4117 16.391 20.65 16.806M22 20L20.977 19.406C20.463 21.272 18.489 22.38 16.568 21.88C15.6528 21.6463 14.8671 21.0604 14.382 20.25M21 13V11.5M21 11.5C21 7.022 21 4.782 19.609 3.391C18.218 2 15.979 2 11.5 2C7.022 2 4.782 2 3.391 3.391C2 4.782 2 7.021 2 11.5M21 11.5H2M2 11.5C2 15.978 2 18.218 3.391 19.609C4.618 20.835 6.503 20.98 10 20.998H11M12.5 6.5H16.5M9 6.5C9 7.19036 8.44036 7.75 7.75 7.75C7.05964 7.75 6.5 7.19036 6.5 6.5C6.5 5.80964 7.05964 5.25 7.75 5.25C8.44036 5.25 9 5.80964 9 6.5ZM9 16.5C9 17.1904 8.44036 17.75 7.75 17.75C7.05964 17.75 6.5 17.1904 6.5 16.5C6.5 15.8096 7.05964 15.25 7.75 15.25C8.44036 15.25 9 15.8096 9 16.5Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </svg>
  );
}

export function Settings2({
  size = "24",
  className,
  props,
}: {
  size?: string;
  className?: string;
  props?: React.SVGProps<SVGSVGElement>;
}) {
  return (
    <svg
      width={ size }
      height={ size }
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M2 12.8799V11.1199C2 10.0799 2.85 9.21994 3.9 9.21994C5.71 9.21994 6.45 7.93994 5.54 6.36994C5.02 5.46994 5.33 4.29994 6.24 3.77994L7.97 2.78994C8.76 2.31994 9.78 2.59994 10.25 3.38994L10.36 3.57994C11.26 5.14994 12.74 5.14994 13.65 3.57994L13.76 3.38994C14.23 2.59994 15.25 2.31994 16.04 2.78994L17.77 3.77994C18.68 4.29994 18.99 5.46994 18.47 6.36994C17.56 7.93994 18.3 9.21994 20.11 9.21994C21.15 9.21994 22.01 10.0699 22.01 11.1199V12.8799C22.01 13.9199 21.16 14.7799 20.11 14.7799C18.3 14.7799 17.56 16.0599 18.47 17.6299C18.99 18.5399 18.68 19.6999 17.77 20.2199L16.04 21.2099C15.25 21.6799 14.23 21.3999 13.76 20.6099L13.65 20.4199C12.75 18.8499 11.27 18.8499 10.36 20.4199L10.25 20.6099C9.78 21.3999 8.76 21.6799 7.97 21.2099L6.24 20.2199C5.33 19.6999 5.02 18.5299 5.54 17.6299C6.45 16.0599 5.71 14.7799 3.9 14.7799C2.85 14.7799 2 13.9199 2 12.8799Z"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </svg>
  );
}
