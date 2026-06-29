import * as React from "react";

/** YÙE text input with optional label + hint. */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  invalid?: boolean;
}

export function Input(props: InputProps): JSX.Element;
