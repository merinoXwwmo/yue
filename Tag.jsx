import React from "react";

const STYLE_ID = "yue-tag-style";
const CSS = `
.yue-tag{display:inline-flex;align-items:center;gap:6px;font-family:var(--font-label);font-weight:var(--weight-regular);font-size:var(--text-small);letter-spacing:0.08em;text-transform:lowercase;font-variant-caps:small-caps;border-radius:var(--radius-tag);padding:5px 10px;line-height:1;border:1px solid transparent;}
.yue-tag--solid{background:var(--scheme-accent,var(--accent));color:#fff;}
.yue-tag--soft{background:var(--surface-accent-soft);color:var(--accent);}
.yue-tag--outline{background:transparent;color:var(--scheme-text,var(--text-primary));border-color:var(--scheme-border,var(--border-default));}
.yue-tag--neutral{background:var(--neutral-1);color:var(--text-secondary);}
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
 * YÙE Tag — small categorical label / chip (6px radius).
 */
export function Tag({ children, variant = "soft", className = "", ...rest }) {
  injectStyle();
  return (
    <span className={`yue-tag yue-tag--${variant} ${className}`.trim()} {...rest}>
      {children}
    </span>
  );
}
