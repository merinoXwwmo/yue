import React from "react";

const STYLE_ID = "yue-button-style";
const CSS = `
.yue-btn{font-family:var(--font-body);font-weight:var(--weight-medium);display:inline-flex;align-items:center;justify-content:center;gap:8px;border:1px solid transparent;border-radius:var(--radius-button);cursor:pointer;text-decoration:none;line-height:1;white-space:nowrap;transition:background var(--duration-fast) var(--ease-standard),color var(--duration-fast) var(--ease-standard),border-color var(--duration-fast) var(--ease-standard),opacity var(--duration-fast) var(--ease-standard),transform var(--duration-fast) var(--ease-standard);}
.yue-btn:active{transform:translateY(1px);}
.yue-btn:focus-visible{outline:none;box-shadow:var(--shadow-focus);}
.yue-btn--sm{height:40px;padding:0 18px;font-size:var(--text-small);}
.yue-btn--md{height:48px;padding:0 24px;font-size:var(--text-regular);}
.yue-btn--lg{height:56px;padding:0 32px;font-size:var(--text-medium);}
.yue-btn--primary{background:var(--scheme-accent,var(--accent));color:#fff;}
.yue-btn--primary:hover{background:var(--accent-hover);}
.yue-btn--secondary{background:transparent;color:var(--scheme-text,var(--text-primary));border-color:var(--scheme-border,var(--border-default));}
.yue-btn--secondary:hover{border-color:var(--scheme-text,var(--text-primary));}
.yue-btn--ghost{background:transparent;color:var(--scheme-text,var(--text-primary));}
.yue-btn--ghost:hover{background:rgba(2,3,3,0.05);}
.yue-btn--link{height:auto;padding:0;background:transparent;color:var(--scheme-accent,var(--accent));border:0;border-radius:0;font-weight:var(--weight-medium);}
.yue-btn--link:hover{opacity:.6;}
.yue-btn[disabled]{opacity:.4;pointer-events:none;}
.yue-btn__icon{display:inline-flex;width:1em;height:1em;}
.yue-btn__icon svg{width:100%;height:100%;}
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
 * YÙE Button — calm, sleek call-to-action.
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  icon,
  iconPosition = "right",
  disabled = false,
  type = "button",
  onClick,
  className = "",
  ...rest
}) {
  injectStyle();
  const cls = `yue-btn yue-btn--${variant} yue-btn--${size} ${className}`.trim();
  const iconNode = icon ? <span className="yue-btn__icon">{icon}</span> : null;
  const content = (
    <>
      {icon && iconPosition === "left" ? iconNode : null}
      {children}
      {icon && iconPosition === "right" ? iconNode : null}
    </>
  );
  if (href && !disabled) {
    return (
      <a className={cls} href={href} onClick={onClick} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button className={cls} type={type} disabled={disabled} onClick={onClick} {...rest}>
      {content}
    </button>
  );
}
