import * as React from "react";

/** YÙE Tag — small uppercase categorical label / chip (6px radius). */
export interface TagProps {
  children?: React.ReactNode;
  /** @default "soft" */
  variant?: "solid" | "soft" | "outline" | "neutral";
  className?: string;
}

export function Tag(props: TagProps): JSX.Element;
