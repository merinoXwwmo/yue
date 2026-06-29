import React from "react";

/**
 * YÙE wordmark. Renders the brand lockup inline in Graced Script.
 * variant "light" = dark ink for light backgrounds (default);
 * variant "dark" = light ink for dark backgrounds.
 * `height` is the cap height in px; the script is scaled up ~1.7x to match.
 */
export function Logo({ variant = "light", height = 28, className = "", ...rest }) {
  const ink = variant === "dark" ? "#f2f2f2" : "#020303";
  return (
    <span
      className={`yue-logo ${className}`.trim()}
      style={{
        fontFamily: "var(--font-wordmark)",
        fontWeight: 400,
        fontSize: `${Math.round(height * 1.7)}px`,
        lineHeight: 1,
        letterSpacing: "0.02em",
        color: ink,
        display: "inline-block",
        userSelect: "none",
      }}
      aria-label="YÙE"
      {...rest}
    >
      yùe
    </span>
  );
}
