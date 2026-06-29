import React from "react";

const STYLE_ID = "yue-editorialcard-style";
const CSS = `
.yue-card{display:flex;flex-direction:column;gap:16px;text-decoration:none;color:var(--scheme-text,var(--text-primary));font-family:var(--font-body);}
.yue-card__media{position:relative;overflow:hidden;border-radius:var(--radius-card);background:var(--neutral-1);}
.yue-card__media img{display:block;width:100%;height:100%;object-fit:cover;transition:transform var(--duration-slow) var(--ease-out);}
.yue-card[href]:hover .yue-card__media img{transform:scale(1.04);}
.yue-card__tag{position:absolute;top:14px;left:14px;}
.yue-card__body{display:flex;flex-direction:column;gap:6px;}
.yue-card__eyebrow{font-family:var(--font-label);font-weight:var(--weight-regular);font-size:var(--text-small);letter-spacing:0.1em;text-transform:lowercase;font-variant-caps:small-caps;color:var(--scheme-text-soft,var(--text-muted));}
.yue-card__title{font-family:var(--font-heading);font-weight:var(--weight-semibold);font-size:var(--h6);line-height:var(--leading-snug);letter-spacing:var(--tracking-tight);}
.yue-card__meta{font-size:var(--text-small);color:var(--scheme-text-soft,var(--text-secondary));}
.yue-card__excerpt{font-size:var(--text-small);line-height:var(--leading-relaxed);color:var(--scheme-text-soft,var(--text-secondary));}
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
 * YÙE EditorialCard — image-led card for collections, products, and journal.
 */
export function EditorialCard({
  image,
  imageAlt = "",
  ratio = "4 / 5",
  eyebrow,
  tag,
  title,
  meta,
  excerpt,
  href,
  className = "",
  ...rest
}) {
  injectStyle();
  const Tag = href ? "a" : "div";
  return (
    <Tag className={`yue-card ${className}`.trim()} href={href} {...rest}>
      <div className="yue-card__media" style={{ aspectRatio: ratio }}>
        {image ? <img src={image} alt={imageAlt} /> : null}
        {tag ? <span className="yue-card__tag">{tag}</span> : null}
      </div>
      <div className="yue-card__body">
        {eyebrow ? <span className="yue-card__eyebrow">{eyebrow}</span> : null}
        {title ? <span className="yue-card__title">{title}</span> : null}
        {meta ? <span className="yue-card__meta">{meta}</span> : null}
        {excerpt ? <span className="yue-card__excerpt">{excerpt}</span> : null}
      </div>
    </Tag>
  );
}
