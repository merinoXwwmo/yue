import * as React from "react";

/** YÙE multi-line text input with optional label. */
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export function Textarea(props: TextareaProps): JSX.Element;
