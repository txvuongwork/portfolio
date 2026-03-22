import type { IconProps } from "@/types";
import type { FunctionComponent } from "react";

export const GmailIcon: FunctionComponent<IconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M1.333 3.2V12.8c0 .442.358.8.8.8H3.6V6.56L8 9.6l4.4-3.04V13.6h1.467a.8.8 0 0 0 .8-.8V3.2c0-.99-1.13-1.556-1.92-.96L8 5.867 3.253 2.24c-.79-.596-1.92-.03-1.92.96z" />
  </svg>
);
