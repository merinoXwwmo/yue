import * as React from "react";

/**
 * YÙE primary button. Sleek, calm CTA used across the site.
 */
export interface ButtonProps {
  children?: React.ReactNode;
  /** Visual style. @default "primary" */
  variant?: "primary" | "secondary" | "ghost" | "link";
  /** Size. @default "md" */
  size?: "sm" | "md" | "lg";
  /** Render as an anchor when set. */
  href?: string;
  /** Optional icon node (e.g. an inline SVG). */
  icon?: React.ReactNode;
  /** @default "right" */
  iconPosition?: "left" | "right";
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
}

export function Button(props: ButtonProps): JSX.Element;
