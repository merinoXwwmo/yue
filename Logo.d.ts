import * as React from "react";

/** YÙE wordmark lockup. Use `light` variant on light backgrounds, `dark` on dark. */
export interface LogoProps {
  /** @default "light" */
  variant?: "light" | "dark";
  /** Cap height in px. @default 28 */
  height?: number;
  className?: string;
}

export function Logo(props: LogoProps): JSX.Element;
