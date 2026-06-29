import * as React from "react";

/** YÙE Eyebrow — the small uppercase accent kicker shown above a section heading. */
export interface EyebrowProps {
  children?: React.ReactNode;
  className?: string;
}

export function Eyebrow(props: EyebrowProps): JSX.Element;
