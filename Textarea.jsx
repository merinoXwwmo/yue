import React from "react";

const STYLE_ID = "yue-textarea-style";
const CSS = `
.yue-textarea{font-family:var(--font-body);font-size:var(--text-regular);line-height:var(--leading-normal);color:var(--scheme-text,var(--text-primary));background:var(--scheme-bg,var(--surface-page));border:1px solid var(--scheme-border,var(--border-default));border-radius:var(--radius-input);padding:14px 16px;width:100%;box-sizing:border-box;resize:vertical;min-height:120px;transition:border-color var(--duration-fast) var(--ease-standard),box-shadow var(--duration-fast) var(--ease-standard);}
.yue-textarea::placeholder{color:var(--text-muted);}
.yue-textarea:hover{border-color:var(--scheme-text,var(--text-primary));}
.yue-textarea:focus{outline:none;border-color:var(--accent);box-shadow:var(--shadow-focus);}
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
 * YÙE Textarea, optionally wrapped with a label.
 */
export function Textarea({ label, id, rows = 5, className = "", ...rest }) {
  injectStyle();
  const taId = id || (label ? `yue-${label.replace(/\s+/g, "-").toLowerCase()}` : undefined);
  const ta = (
    <textarea id={taId} rows={rows} className={`yue-textarea ${className}`.trim()} {...rest} />
  );
  if (!label) return ta;
  return (
    <div className="yue-field">
      <label className="yue-field__label" htmlFor={taId}>{label}</label>
      {ta}
    </div>
  );
}
