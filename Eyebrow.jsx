import React from "react";

const STYLE_ID = "yue-eyebrow-style";
const CSS = `
.yue-eyebrow{font-family:var(--font-label);font-weight:var(--weight-regular);font-size:var(--text-medium);letter-spacing:0.12em;text-transform:lowercase;font-variant-caps:small-caps;color:var(--scheme-accent,var(--accent));display:inline-block;}
`;

function injectStyle() {
  if (typeof document !== "undefined" && !document.getElementById(STYLE_ID)) {
    const el = document.createElement("style");
    el.id = STYLE_ID;
    el.textContent = CSS;
    document.head.appendChild(el);
  }
}

/**
 * YÙE Eyebrow — the small uppercase kicker above a heading.
 */
export function Eyebrow({ children, className = "", ...rest }) {
  injectStyle();
  return (
    <span className={`yue-eyebrow ${className}`.trim()} {...rest}>
      {children}
    </span>
  );
}
