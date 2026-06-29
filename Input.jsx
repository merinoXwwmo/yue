import React from "react";

const STYLE_ID = "yue-input-style";
const CSS = `
.yue-field{display:flex;flex-direction:column;gap:8px;font-family:var(--font-body);}
.yue-field__label{font-size:var(--text-small);font-weight:var(--weight-medium);color:var(--scheme-text,var(--text-primary));}
.yue-field__hint{font-size:var(--text-tiny);color:var(--text-muted);}
.yue-input{font-family:var(--font-body);font-size:var(--text-regular);color:var(--scheme-text,var(--text-primary));background:var(--scheme-bg,var(--surface-page));border:1px solid var(--scheme-border,var(--border-default));border-radius:var(--radius-input);height:48px;padding:0 16px;width:100%;box-sizing:border-box;transition:border-color var(--duration-fast) var(--ease-standard),box-shadow var(--duration-fast) var(--ease-standard);}
.yue-input::placeholder{color:var(--text-muted);}
.yue-input:hover{border-color:var(--scheme-text,var(--text-primary));}
.yue-input:focus{outline:none;border-color:var(--accent);box-shadow:var(--shadow-focus);}
.yue-input[disabled]{opacity:.5;pointer-events:none;}
.yue-input--invalid{border-color:var(--shingle-fawn-5);}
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
 * YÙE text Input, optionally wrapped with a label + hint.
 */
export function Input({
  label,
  hint,
  id,
  type = "text",
  invalid = false,
  className = "",
  ...rest
}) {
  injectStyle();
  const inputId = id || (label ? `yue-${label.replace(/\s+/g, "-").toLowerCase()}` : undefined);
  const input = (
    <input
      id={inputId}
      type={type}
      className={`yue-input ${invalid ? "yue-input--invalid" : ""} ${className}`.trim()}
      {...rest}
    />
  );
  if (!label && !hint) return input;
  return (
    <div className="yue-field">
      {label ? <label className="yue-field__label" htmlFor={inputId}>{label}</label> : null}
      {input}
      {hint ? <span className="yue-field__hint">{hint}</span> : null}
    </div>
  );
}
