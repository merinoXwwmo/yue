/* @ds-bundle: {"format":3,"namespace":"YEDesignSystem_730568","components":[{"name":"EditorialCard","sourcePath":"components/content/EditorialCard.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Logo","sourcePath":"components/core/Logo.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Textarea","sourcePath":"components/forms/Textarea.jsx"}],"sourceHashes":{"components/content/EditorialCard.jsx":"88868e8e820f","components/core/Button.jsx":"60d624b7bee9","components/core/Eyebrow.jsx":"80f9a7a13336","components/core/Logo.jsx":"731f898f95f0","components/core/Tag.jsx":"fce57b0055cb","components/forms/Input.jsx":"d3e9fd3e9ba8","components/forms/Textarea.jsx":"1addc2518643","ui_kits/website/Announce.jsx":"93eaaa099f19","ui_kits/website/ArticlePage.jsx":"a78b4928ffaf","ui_kits/website/Banner.jsx":"e1555d815d7b","ui_kits/website/CategoryRail.jsx":"3008a71f7af0","ui_kits/website/CollectionStory.jsx":"dc96213125bd","ui_kits/website/CollectionsPage.jsx":"c4035482597b","ui_kits/website/CtaBand.jsx":"1b5290bc16a8","ui_kits/website/FeatureSplit.jsx":"9c0d6bf1cf10","ui_kits/website/FeatureStatement.jsx":"ebf9dc059164","ui_kits/website/FeaturesList.jsx":"d2b60cb4a3fa","ui_kits/website/Footer.jsx":"024c8cb31a79","ui_kits/website/HeroHeader.jsx":"a71ad8d86fd1","ui_kits/website/JournalPage.jsx":"646c71d4f714","ui_kits/website/Navbar.jsx":"6be390994ac3","ui_kits/website/Newsletter.jsx":"b8b447f3a05a","ui_kits/website/PageHeader.jsx":"4645a9222752","ui_kits/website/ProductPage.jsx":"e2f8b8ea2143","ui_kits/website/Tagline.jsx":"4e2591d7c38d","ui_kits/website/TwoUp.jsx":"d5d0239c8430"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.YEDesignSystem_730568 = window.YEDesignSystem_730568 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/content/EditorialCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function EditorialCard({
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
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: `yue-card ${className}`.trim(),
    href: href
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "yue-card__media",
    style: {
      aspectRatio: ratio
    }
  }, image ? /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: imageAlt
  }) : null, tag ? /*#__PURE__*/React.createElement("span", {
    className: "yue-card__tag"
  }, tag) : null), /*#__PURE__*/React.createElement("div", {
    className: "yue-card__body"
  }, eyebrow ? /*#__PURE__*/React.createElement("span", {
    className: "yue-card__eyebrow"
  }, eyebrow) : null, title ? /*#__PURE__*/React.createElement("span", {
    className: "yue-card__title"
  }, title) : null, meta ? /*#__PURE__*/React.createElement("span", {
    className: "yue-card__meta"
  }, meta) : null, excerpt ? /*#__PURE__*/React.createElement("span", {
    className: "yue-card__excerpt"
  }, excerpt) : null));
}
Object.assign(__ds_scope, { EditorialCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/EditorialCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Button({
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
  const iconNode = icon ? /*#__PURE__*/React.createElement("span", {
    className: "yue-btn__icon"
  }, icon) : null;
  const content = /*#__PURE__*/React.createElement(React.Fragment, null, icon && iconPosition === "left" ? iconNode : null, children, icon && iconPosition === "right" ? iconNode : null);
  if (href && !disabled) {
    return /*#__PURE__*/React.createElement("a", _extends({
      className: cls,
      href: href,
      onClick: onClick
    }, rest), content);
  }
  return /*#__PURE__*/React.createElement("button", _extends({
    className: cls,
    type: type,
    disabled: disabled,
    onClick: onClick
  }, rest), content);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Eyebrow({
  children,
  className = "",
  ...rest
}) {
  injectStyle();
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `yue-eyebrow ${className}`.trim()
  }, rest), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * YÙE wordmark. Renders the brand lockup inline in Graced Script.
 * variant "light" = dark ink for light backgrounds (default);
 * variant "dark" = light ink for dark backgrounds.
 * `height` is the cap height in px; the script is scaled up ~1.7x to match.
 */
function Logo({
  variant = "light",
  height = 28,
  className = "",
  ...rest
}) {
  const ink = variant === "dark" ? "#f2f2f2" : "#020303";
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `yue-logo ${className}`.trim(),
    style: {
      fontFamily: "var(--font-wordmark)",
      fontWeight: 400,
      fontSize: `${Math.round(height * 1.7)}px`,
      lineHeight: 1,
      letterSpacing: "0.02em",
      color: ink,
      display: "inline-block",
      userSelect: "none"
    },
    "aria-label": "Y\xD9E"
  }, rest), "y\xF9e");
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Tag({
  children,
  variant = "soft",
  className = "",
  ...rest
}) {
  injectStyle();
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `yue-tag yue-tag--${variant} ${className}`.trim()
  }, rest), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Input({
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
  const input = /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    type: type,
    className: `yue-input ${invalid ? "yue-input--invalid" : ""} ${className}`.trim()
  }, rest));
  if (!label && !hint) return input;
  return /*#__PURE__*/React.createElement("div", {
    className: "yue-field"
  }, label ? /*#__PURE__*/React.createElement("label", {
    className: "yue-field__label",
    htmlFor: inputId
  }, label) : null, input, hint ? /*#__PURE__*/React.createElement("span", {
    className: "yue-field__hint"
  }, hint) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Textarea({
  label,
  id,
  rows = 5,
  className = "",
  ...rest
}) {
  injectStyle();
  const taId = id || (label ? `yue-${label.replace(/\s+/g, "-").toLowerCase()}` : undefined);
  const ta = /*#__PURE__*/React.createElement("textarea", _extends({
    id: taId,
    rows: rows,
    className: `yue-textarea ${className}`.trim()
  }, rest));
  if (!label) return ta;
  return /*#__PURE__*/React.createElement("div", {
    className: "yue-field"
  }, /*#__PURE__*/React.createElement("label", {
    className: "yue-field__label",
    htmlFor: taId
  }, label), ta);
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Announce.jsx
try { (() => {
// YÙE — thin announcement bar (Sunspel-style utility strip).
function Announce({
  children,
  onNavigate
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "yue-announce"
  }, children || /*#__PURE__*/React.createElement("span", null, "Carbon-neutral shipping on every order. ", /*#__PURE__*/React.createElement("a", {
    onClick: () => onNavigate && onNavigate("Collections")
  }, "Shop the wardrobe")));
}
window.Announce = Announce;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Announce.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ArticlePage.jsx
try { (() => {
// YÙE website — Article (blog post). Editorial header + long-form body.
const {
  Eyebrow
} = window.YEDesignSystem_730568;
function ArticlePage({
  onNavigate
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", {
    className: "yue-section--tight scheme-2",
    style: {
      paddingTop: 88,
      paddingBottom: 48
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 720,
      margin: "0 auto",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Philosophy"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: "var(--h2)",
      marginTop: 16
    }
  }, "On wearing fewer things"), /*#__PURE__*/React.createElement("div", {
    className: "yue-article__meta",
    style: {
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement("span", null, "June 2026"), /*#__PURE__*/React.createElement("span", null, "\xB7"), /*#__PURE__*/React.createElement("span", null, "4 min read")))), /*#__PURE__*/React.createElement("div", {
    className: "yue-container",
    style: {
      marginTop: 48
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 980,
      margin: "0 auto",
      borderRadius: "var(--radius-card)",
      overflow: "hidden",
      aspectRatio: "16 / 9",
      background: "var(--neutral-1)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/images/ad-origin-flock.jpg",
    alt: "",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  })))), /*#__PURE__*/React.createElement("section", {
    className: "yue-section scheme-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-container"
  }, /*#__PURE__*/React.createElement("article", {
    className: "yue-article"
  }, /*#__PURE__*/React.createElement("p", null, "There is a particular kind of quiet that comes from owning less. Not the austerity of a bare room, but the ease of a wardrobe where every piece is one you'd choose again."), /*#__PURE__*/React.createElement("p", null, "We started Y\xD9E from a simple frustration: most clothes are made to be replaced. They're designed for a season, priced to be disposable, and built to look right in a photograph rather than feel right after a year of wear. We wanted the opposite \u2014 fewer pieces, made well enough that you stop thinking about them."), /*#__PURE__*/React.createElement("h3", null, "The piece you reach for first"), /*#__PURE__*/React.createElement("p", null, "Restraint isn't about deprivation. It's about clarity. When you carry only the things that earn their place, getting dressed becomes effortless \u2014 and the pieces themselves get better with age, softening into something that feels entirely yours."), /*#__PURE__*/React.createElement("figure", null, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/images/ad-studio-rail.jpg",
    alt: "A small, deliberate wardrobe"
  }), /*#__PURE__*/React.createElement("figcaption", null, "A wardrobe organised by how you live, not by season.")), /*#__PURE__*/React.createElement("p", null, "Australian Merino makes this possible. A single honest fibre that regulates temperature, resists odour, and holds its shape \u2014 so one well-made crew can do the work of five lesser ones. The material does the heavy lifting; our job is to get out of its way."), /*#__PURE__*/React.createElement("p", null, "So this is our quiet argument for less: not as a sacrifice, but as a relief. Keep the things that last. Let the rest go.")))));
}
window.ArticlePage = ArticlePage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ArticlePage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Banner.jsx
try { (() => {
// YÙE website — Full-bleed banner with centered overlay CTA (Sunspel banner).
const {
  Button
} = window.YEDesignSystem_730568;
function Banner({
  image,
  eyebrow,
  heading,
  cta,
  onNavigate
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "yue-banner"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/images/" + image,
    alt: heading
  }), /*#__PURE__*/React.createElement("div", {
    className: "yue-banner__inner"
  }, eyebrow ? /*#__PURE__*/React.createElement("span", {
    className: "yue-bleed-hero__eyebrow"
  }, eyebrow) : null, /*#__PURE__*/React.createElement("h2", null, heading), cta ? /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: () => onNavigate && onNavigate(cta.to),
    style: {
      background: "rgba(255,255,255,0.92)",
      borderColor: "transparent"
    }
  }, cta.label) : null));
}
window.Banner = Banner;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Banner.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/CategoryRail.jsx
try { (() => {
// YÙE website — Category rail (Sunspel horizontal category slider).
const {
  Eyebrow
} = window.YEDesignSystem_730568;
const CATS = [{
  img: "placeholder-product-portrait.png",
  label: "The Rib Tank"
}, {
  img: "placeholder-product-portrait.png",
  label: "The Cami"
}, {
  img: "placeholder-product-portrait.png",
  label: "The Cable Crew"
}, {
  img: "placeholder-product-portrait.png",
  label: "The Aran Turtleneck"
}];
function CategoryRail({
  scheme = "scheme-1",
  onNavigate
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "yue-rail " + scheme
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-rail__head"
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Shop by piece")), /*#__PURE__*/React.createElement("div", {
    className: "yue-rail__track"
  }, CATS.map(c => /*#__PURE__*/React.createElement("div", {
    className: "yue-rail__item",
    key: c.label,
    onClick: () => onNavigate && onNavigate("Collections")
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-rail__media"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/images/" + c.img,
    alt: c.label
  })), /*#__PURE__*/React.createElement("span", {
    className: "yue-rail__label"
  }, c.label))))));
}
window.CategoryRail = CategoryRail;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/CategoryRail.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/CollectionStory.jsx
try { (() => {
// YÙE website — Editorial collection story (Sunspel "The T-shirt Collection").
const {
  Button,
  Eyebrow
} = window.YEDesignSystem_730568;
function CollectionStory({
  scheme = "scheme-2",
  reverse = false,
  eyebrow,
  heading,
  body,
  cta,
  image,
  onNavigate
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "yue-story " + (reverse ? "yue-story--reverse " : "") + scheme
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-story__body"
  }, eyebrow ? /*#__PURE__*/React.createElement(Eyebrow, null, eyebrow) : null, /*#__PURE__*/React.createElement("h2", null, heading), body ? /*#__PURE__*/React.createElement("p", null, body) : null, cta ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: () => onNavigate && onNavigate(cta.to)
  }, cta.label)) : null), /*#__PURE__*/React.createElement("div", {
    className: "yue-story__media"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/images/" + image,
    alt: heading
  })));
}
window.CollectionStory = CollectionStory;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/CollectionStory.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/CollectionsPage.jsx
try { (() => {
// YÙE website — Collections page. Compact header + hairline toolbar + quiet product grid.
const {
  Eyebrow
} = window.YEDesignSystem_730568;
const PRODUCTS = [{
  id: "the-cami",
  img: "placeholder-product-portrait.png",
  alt: "placeholder-product-portrait.png",
  name: "The Cami",
  cat: "Lightweight",
  price: "$90",
  colors: ["#b3a89e", "#1c1d1a"]
}, {
  id: "the-rib-tank",
  img: "placeholder-product-portrait.png",
  alt: "placeholder-product-portrait.png",
  name: "The Rib Tank",
  cat: "Lightweight",
  price: "$140",
  tag: "New",
  colors: ["#ded4c6", "#c6b6a0", "#b9b1ab", "#1c1d1a"]
}, {
  id: "the-skivvy",
  img: "placeholder-product-portrait.png",
  alt: "placeholder-product-portrait.png",
  name: "The Rib Tank, Black",
  cat: "Lightweight",
  price: "$140",
  colors: ["#1c1d1a", "#b9b1ab"]
}, {
  id: "the-diagonal",
  img: "placeholder-product-portrait.png",
  alt: "placeholder-product-portrait.png",
  name: "The Cable Crew",
  cat: "Knits",
  price: "$200",
  colors: ["#b58b71", "#1c1d1a"]
}, {
  id: "the-cable",
  img: "placeholder-product-portrait.png",
  alt: "placeholder-product-portrait.png",
  name: "The Cable Crew, Black",
  cat: "Knits",
  price: "$200",
  colors: ["#1c1d1a", "#b58b71"]
}, {
  id: "the-turtleneck",
  img: "placeholder-product-portrait.png",
  alt: "placeholder-product-portrait.png",
  name: "The Aran Turtleneck",
  cat: "Knits",
  price: "$240",
  tag: "New",
  colors: ["#dcd9d5", "#beb1ae", "#1c1d1a"]
}];
const FILTERS = ["All", "Lightweight", "Knits"];
const B = "../../assets/images/";
function ProductCard({
  p,
  onProduct
}) {
  return /*#__PURE__*/React.createElement("a", {
    className: "yue-product",
    href: "#",
    onClick: e => {
      e.preventDefault();
      onProduct && onProduct(p.id);
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-product__media"
  }, /*#__PURE__*/React.createElement("img", {
    src: B + p.img,
    alt: p.name
  }), /*#__PURE__*/React.createElement("img", {
    className: "is-alt",
    src: B + p.alt,
    alt: "",
    "aria-hidden": "true"
  }), p.tag ? /*#__PURE__*/React.createElement("span", {
    className: "yue-product__tag"
  }, p.tag) : null), /*#__PURE__*/React.createElement("div", {
    className: "yue-product__body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-product__row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "yue-product__name"
  }, p.name), /*#__PURE__*/React.createElement("span", {
    className: "yue-product__price"
  }, p.price)), /*#__PURE__*/React.createElement("div", {
    className: "yue-swatches",
    "aria-hidden": "true"
  }, p.colors.map((c, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: "yue-swatch",
    style: {
      background: c
    }
  })))));
}
function CollectionsPage({
  onNavigate,
  onProduct
}) {
  const [filter, setFilter] = React.useState("All");
  const shown = filter === "All" ? PRODUCTS : PRODUCTS.filter(p => p.cat === filter);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", {
    className: "yue-section--tight scheme-2",
    style: {
      paddingTop: 88,
      paddingBottom: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-container",
    style: {
      textAlign: "center",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "The wardrobe"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: "var(--h2)"
    }
  }, "Collections"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--text-medium)",
      lineHeight: "var(--leading-snug)",
      color: "var(--scheme-text-soft)",
      maxWidth: "44ch"
    }
  }, "A small set of Australian Merino pieces \u2014 the lightweight layers first, the knits behind them."))), /*#__PURE__*/React.createElement("section", {
    className: "scheme-1",
    style: {
      paddingBottom: "var(--section-padding-y)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-toolbar",
    role: "group",
    "aria-label": "Filter by use"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-toolbar__filters"
  }, FILTERS.map(f => /*#__PURE__*/React.createElement("button", {
    key: f,
    className: "yue-toolbar__filter",
    "aria-pressed": filter === f,
    onClick: () => setFilter(f)
  }, f))), /*#__PURE__*/React.createElement("span", {
    className: "yue-toolbar__count"
  }, shown.length, " ", shown.length === 1 ? "piece" : "pieces")), /*#__PURE__*/React.createElement("div", {
    className: "yue-pgrid yue-pgrid--quiet"
  }, shown.map(p => /*#__PURE__*/React.createElement(ProductCard, {
    key: p.id,
    p: p,
    onProduct: onProduct
  }))))));
}
window.CollectionsPage = CollectionsPage;
window.YUE_PRODUCTS = PRODUCTS;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/CollectionsPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/CtaBand.jsx
try { (() => {
// YÙE website — CTA band (cta-65, Scheme 3). Understated centered prompt.
const {
  Button,
  Eyebrow
} = window.YEDesignSystem_730568;
function CtaBand({
  eyebrow,
  heading,
  label,
  to,
  onNavigate
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "yue-section scheme-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-statement"
  }, eyebrow ? /*#__PURE__*/React.createElement(Eyebrow, null, eyebrow) : null, /*#__PURE__*/React.createElement("h2", null, heading), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: () => onNavigate && onNavigate(to)
  }, label)))));
}
window.CtaBand = CtaBand;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/CtaBand.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/FeatureSplit.jsx
try { (() => {
// YÙE website — Split feature (layout-138 / 528 / 566). Image + text, reversible.
const {
  Button,
  Eyebrow
} = window.YEDesignSystem_730568;
function FeatureSplit({
  scheme = "scheme-1",
  reverse = false,
  eyebrow,
  heading,
  body,
  bullets,
  cta,
  image,
  onNavigate
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "yue-section " + scheme
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-split" + (reverse ? " yue-split--reverse" : "")
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-split__body"
  }, eyebrow ? /*#__PURE__*/React.createElement(Eyebrow, null, eyebrow) : null, /*#__PURE__*/React.createElement("h2", null, heading), body ? /*#__PURE__*/React.createElement("p", null, body) : null, bullets ? /*#__PURE__*/React.createElement("div", {
    className: "yue-split__list"
  }, bullets.map(b => /*#__PURE__*/React.createElement("div", {
    className: "yue-split__list-item",
    key: b
  }, b))) : null, cta ? /*#__PURE__*/React.createElement("div", {
    className: "yue-split__actions"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: () => onNavigate && onNavigate(cta.to)
  }, cta.label)) : null), /*#__PURE__*/React.createElement("div", {
    className: "yue-split__media"
  }, /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: heading
  })))));
}
window.FeatureSplit = FeatureSplit;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/FeatureSplit.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/FeatureStatement.jsx
try { (() => {
// YÙE website — Statement / editorial block (layout-538). Centered text-led.
const {
  Eyebrow,
  Button
} = window.YEDesignSystem_730568;
function FeatureStatement({
  scheme = "scheme-3",
  eyebrow,
  heading,
  body,
  cta,
  onNavigate
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "yue-section " + scheme
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-statement"
  }, eyebrow ? /*#__PURE__*/React.createElement(Eyebrow, null, eyebrow) : null, /*#__PURE__*/React.createElement("h2", null, heading), body ? /*#__PURE__*/React.createElement("p", null, body) : null, cta ? /*#__PURE__*/React.createElement(Button, {
    variant: "link",
    onClick: () => onNavigate && onNavigate(cta.to)
  }, cta.label) : null)));
}
window.FeatureStatement = FeatureStatement;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/FeatureStatement.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/FeaturesList.jsx
try { (() => {
// YÙE website — Features List (Scheme 1). layout-239: heading + 3 collection cards.
const {
  EditorialCard,
  Eyebrow,
  Button
} = window.YEDesignSystem_730568;
const COLLECTIONS = [{
  img: "ad-life-venice.jpg",
  eyebrow: "01 — Lightweight",
  title: "Foundation",
  meta: "6 pieces"
}, {
  img: "ad-studio-rail.jpg",
  eyebrow: "02 — Knitwear",
  title: "Knits",
  meta: "8 pieces"
}, {
  img: "ad-life-golden.jpg",
  eyebrow: "03 — Collaborators",
  title: "YÙE + U",
  meta: "Collaboration"
}];
function FeaturesList({
  onNavigate
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "yue-section scheme-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-head yue-head--between"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-head",
    style: {
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Collections"), /*#__PURE__*/React.createElement("h2", null, "Three ways to begin.")), /*#__PURE__*/React.createElement(Button, {
    variant: "link",
    onClick: () => onNavigate && onNavigate("Collections")
  }, "View all collections \u2192")), /*#__PURE__*/React.createElement("div", {
    className: "yue-grid-3"
  }, COLLECTIONS.map(c => /*#__PURE__*/React.createElement(EditorialCard, {
    key: c.title,
    href: "#",
    image: "../../assets/images/" + c.img,
    eyebrow: c.eyebrow,
    title: c.title,
    meta: c.meta,
    ratio: "4 / 5"
  })))));
}
window.FeaturesList = FeaturesList;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/FeaturesList.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Footer.jsx
try { (() => {
// YÙE website — Footer (Scheme 1).
const {
  Logo
} = window.YEDesignSystem_730568;
const COLS = [{
  h: "Shop",
  links: ["Foundation", "Signature", "YÙE + U", "All collections"]
}, {
  h: "About",
  links: ["Our philosophy", "Material", "Journal", "Contact"]
}, {
  h: "Company",
  links: ["Investor & Corporate", "Stockists", "Care", "Returns"]
}];
function Footer({
  onNavigate
}) {
  return /*#__PURE__*/React.createElement("footer", {
    className: "yue-footer scheme-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-footer__top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-footer__col"
  }, /*#__PURE__*/React.createElement(Logo, {
    height: 26
  }), /*#__PURE__*/React.createElement("p", {
    className: "yue-footer__blurb"
  }, "A small wardrobe of Australian Merino, made in small runs and designed to last.")), COLS.map(col => /*#__PURE__*/React.createElement("div", {
    className: "yue-footer__col",
    key: col.h
  }, /*#__PURE__*/React.createElement("h4", null, col.h), col.links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    onClick: () => onNavigate && onNavigate(l)
  }, l))))), /*#__PURE__*/React.createElement("div", {
    className: "yue-footer__bottom"
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Y\xD9E. Made with Australian Merino."), /*#__PURE__*/React.createElement("span", null, "Privacy \xB7 Terms"))));
}
window.Footer = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/HeroHeader.jsx
try { (() => {
// YÙE website — Full-bleed hero (Sunspel-style). Centered overlay + dual CTA.
const {
  Button
} = window.YEDesignSystem_730568;
function HeroHeader({
  onNavigate
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "yue-bleed-hero"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/images/ad-origin-flock.jpg",
    alt: "Y\xD9E merino, the flock"
  }), /*#__PURE__*/React.createElement("div", {
    className: "yue-bleed-hero__scrim"
  }), /*#__PURE__*/React.createElement("div", {
    className: "yue-bleed-hero__inner"
  }, /*#__PURE__*/React.createElement("span", {
    className: "yue-bleed-hero__eyebrow"
  }, "The Summer Wardrobe"), /*#__PURE__*/React.createElement("h1", null, "Fewer, better things."), /*#__PURE__*/React.createElement("div", {
    className: "yue-bleed-hero__actions"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: () => onNavigate && onNavigate("Collections")
  }, "Shop the collection"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: () => onNavigate && onNavigate("Material")
  }, "The material"))));
}
window.HeroHeader = HeroHeader;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/HeroHeader.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/JournalPage.jsx
try { (() => {
// YÙE website — Journal page. Featured entry + editorial grid + newsletter.
const {
  EditorialCard,
  Eyebrow
} = window.YEDesignSystem_730568;
const ENTRIES = [{
  img: "ad-life-golden.jpg",
  cat: "Philosophy",
  title: "On wearing fewer things",
  excerpt: "A short note on restraint, and the pieces that earn their place in a small wardrobe.",
  date: "June 2026",
  read: "4 min"
}, {
  img: "ad-making-yarn.jpg",
  cat: "Material",
  title: "The Australian Merino story",
  excerpt: "From a single fibre to a finished garment — the quiet journey behind every YÙE piece.",
  date: "May 2026",
  read: "6 min"
}, {
  img: "ad-studio-rail.jpg",
  cat: "Living",
  title: "A wardrobe that lasts",
  excerpt: "How a handful of well-chosen pieces can replace a closet full of nearly-rights.",
  date: "April 2026",
  read: "5 min"
}, {
  img: "ad-life-venice.jpg",
  cat: "Care",
  title: "Care notes",
  excerpt: "Washing, drying, and resting Australian Merino so it stays with you for years.",
  date: "March 2026",
  read: "3 min"
}];
function JournalPage({
  onNavigate,
  onArticle
}) {
  const lead = ENTRIES[0];
  const rest = ENTRIES.slice(1);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", {
    className: "yue-section--tight scheme-2",
    style: {
      paddingTop: 96,
      paddingBottom: 56
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-container"
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Notes from the studio"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: "var(--h1)",
      marginTop: 16
    }
  }, "Journal"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--text-large)",
      lineHeight: "var(--leading-snug)",
      color: "var(--scheme-text-soft)",
      maxWidth: "40ch",
      marginTop: 20
    }
  }, "Occasional writing on material, restraint, and the things worth keeping."))), /*#__PURE__*/React.createElement("section", {
    className: "yue-section scheme-1",
    style: {
      paddingTop: 48
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-container"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onArticle && onArticle(lead.title);
    },
    className: "yue-split",
    style: {
      marginBottom: 96,
      textDecoration: "none",
      color: "inherit",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-split__media",
    style: {
      aspectRatio: "3 / 2"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/images/" + lead.img,
    alt: lead.title
  })), /*#__PURE__*/React.createElement("div", {
    className: "yue-split__body"
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Featured \xB7 ", lead.cat), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: "var(--h3)"
    }
  }, lead.title), /*#__PURE__*/React.createElement("p", null, lead.excerpt), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-label)",
      fontVariantCaps: "small-caps",
      fontSize: "var(--text-small)",
      letterSpacing: ".04em",
      color: "var(--text-muted)",
      marginTop: 8
    }
  }, lead.date, " \xB7 ", lead.read, " read"))), /*#__PURE__*/React.createElement("div", {
    className: "yue-pgrid"
  }, rest.map(e => /*#__PURE__*/React.createElement(EditorialCard, {
    key: e.title,
    image: "../../assets/images/" + e.img,
    eyebrow: e.cat,
    title: e.title,
    excerpt: e.excerpt,
    meta: e.date + " · " + e.read,
    ratio: "3 / 2",
    href: "#",
    onClick: ev => {
      ev.preventDefault();
      onArticle && onArticle(e.title);
    }
  }))))));
}
window.JournalPage = JournalPage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/JournalPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Navbar.jsx
try { (() => {
// YÙE website — Navbar (Scheme 2). Sticky, sleek, with mobile drawer.
const {
  Logo
} = window.YEDesignSystem_730568;
const NAV_LINKS = ["Collections", "Material", "About", "Journal", "YÙE + U"];
const ICONS = "../../assets/svgs/";
function Navbar({
  onNavigate,
  active
}) {
  const [open, setOpen] = React.useState(false);
  return /*#__PURE__*/React.createElement("header", {
    className: "yue-nav scheme-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-container yue-nav__inner"
  }, /*#__PURE__*/React.createElement("button", {
    className: "yue-nav__burger yue-icon-btn",
    "aria-label": "Menu",
    onClick: () => setOpen(true)
  }, /*#__PURE__*/React.createElement("img", {
    src: ICONS + "navbar-3.svg",
    alt: ""
  })), /*#__PURE__*/React.createElement("nav", {
    className: "yue-nav__links"
  }, NAV_LINKS.map(l => /*#__PURE__*/React.createElement("button", {
    key: l,
    className: "yue-nav__link",
    "aria-current": active === l ? "true" : undefined,
    onClick: () => onNavigate && onNavigate(l)
  }, l))), /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate && onNavigate("Home");
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    height: 24
  })), /*#__PURE__*/React.createElement("div", {
    className: "yue-nav__actions"
  }, /*#__PURE__*/React.createElement("button", {
    className: "yue-icon-btn",
    "aria-label": "Search"
  }, /*#__PURE__*/React.createElement("img", {
    src: ICONS + "navbar-0.svg",
    alt: ""
  })), /*#__PURE__*/React.createElement("button", {
    className: "yue-icon-btn",
    "aria-label": "Account"
  }, /*#__PURE__*/React.createElement("img", {
    src: ICONS + "navbar-1.svg",
    alt: ""
  })), /*#__PURE__*/React.createElement("button", {
    className: "yue-icon-btn",
    "aria-label": "Bag"
  }, /*#__PURE__*/React.createElement("img", {
    src: ICONS + "navbar-2.svg",
    alt: ""
  })))), open && /*#__PURE__*/React.createElement("div", {
    className: "yue-mobile",
    style: {
      position: "fixed",
      inset: 0,
      background: "var(--scheme-bg)",
      zIndex: 100,
      padding: "24px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      height: 52
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    height: 22
  }), /*#__PURE__*/React.createElement("button", {
    className: "yue-icon-btn",
    "aria-label": "Close",
    onClick: () => setOpen(false)
  }, /*#__PURE__*/React.createElement("img", {
    src: ICONS + "navbar-4.svg",
    alt: ""
  }))), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8,
      marginTop: 32
    }
  }, NAV_LINKS.map(l => /*#__PURE__*/React.createElement("button", {
    key: l,
    className: "yue-nav__link",
    style: {
      fontFamily: "var(--font-heading)",
      fontSize: 32,
      textAlign: "left",
      padding: "8px 0"
    },
    onClick: () => {
      setOpen(false);
      onNavigate && onNavigate(l);
    }
  }, l)))));
}
window.Navbar = Navbar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Navbar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Newsletter.jsx
try { (() => {
// YÙE website — Newsletter (Scheme 1). cta-26: minimal email capture.
const {
  Button,
  Input,
  Eyebrow
} = window.YEDesignSystem_730568;
function Newsletter() {
  const [email, setEmail] = React.useState("");
  const [sent, setSent] = React.useState(false);
  return /*#__PURE__*/React.createElement("section", {
    className: "yue-section scheme-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-news"
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Stay close"), /*#__PURE__*/React.createElement("h2", null, "Quiet updates, now and then."), /*#__PURE__*/React.createElement("p", null, "New pieces, journal entries, and the occasional note from the studio."), sent ? /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--accent)",
      fontSize: "var(--text-medium)"
    }
  }, "Thank you \u2014 you're on the list.") : /*#__PURE__*/React.createElement("form", {
    className: "yue-news__form",
    onSubmit: e => {
      e.preventDefault();
      if (email.trim()) setSent(true);
    }
  }, /*#__PURE__*/React.createElement(Input, {
    type: "email",
    placeholder: "you@example.com",
    "aria-label": "Email",
    value: email,
    onChange: e => setEmail(e.target.value),
    required: true
  }), /*#__PURE__*/React.createElement(Button, {
    type: "submit",
    variant: "primary"
  }, "Join")), /*#__PURE__*/React.createElement("span", {
    className: "yue-news__note"
  }, "No promotions. Unsubscribe anytime."))));
}
window.Newsletter = Newsletter;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Newsletter.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/PageHeader.jsx
try { (() => {
// YÙE website — Page Header (header-64, Scheme 2). Minimal title + supporting line.
const {
  Eyebrow
} = window.YEDesignSystem_730568;
function PageHeader({
  eyebrow,
  title,
  lede,
  align = "left"
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "yue-section--tight scheme-2",
    style: {
      paddingTop: 96,
      paddingBottom: 64
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 760,
      margin: align === "center" ? "0 auto" : 0,
      textAlign: align
    }
  }, eyebrow ? /*#__PURE__*/React.createElement(Eyebrow, null, eyebrow) : null, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: "var(--h1)",
      marginTop: 16
    }
  }, title), lede ? /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--text-large)",
      lineHeight: "var(--leading-snug)",
      color: "var(--scheme-text-soft)",
      maxWidth: "44ch",
      margin: align === "center" ? "20px auto 0" : "20px 0 0"
    }
  }, lede) : null)));
}
window.PageHeader = PageHeader;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/PageHeader.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ProductPage.jsx
try { (() => {
// YÙE website — Product Detail page (PDP). Stacked gallery + sticky buy column with detail accordions + related.
const {
  Button,
  Tag,
  Eyebrow,
  EditorialCard
} = window.YEDesignSystem_730568;

// The gallery holds 'image to come' placeholders until the product shoot lands.
const LEAD = ["placeholder-product-portrait.png"];
const COLOR_IMG = {
  natural: "placeholder-product-portrait.png",
  beige: "placeholder-product-portrait.png",
  grey: "placeholder-product-portrait.png",
  black: "placeholder-product-portrait.png"
};
const RELATED = [{
  img: "placeholder-product-portrait.png",
  name: "The Cami",
  price: "$90",
  cat: "Foundation"
}, {
  img: "placeholder-product-portrait.png",
  name: "The Cami, Black",
  price: "$90",
  cat: "Foundation"
}, {
  img: "placeholder-product-portrait.png",
  name: "The Cable Crew",
  price: "$200",
  cat: "Knits"
}];
const COLORS = [{
  id: "natural",
  label: "Natural",
  hex: "#ded4c6"
}, {
  id: "beige",
  label: "Beige",
  hex: "#c6b6a0"
}, {
  id: "grey",
  label: "Grey",
  hex: "#b9b1ab"
}, {
  id: "black",
  label: "Black",
  hex: "#1c1d1a"
}];
const SIZES = ["XS", "S", "M", "L", "XL"];
const DETAILS = [["Details", "A fine-gauge Australian Merino tank in a close vertical rib, with a clean mock neckline and a neat ribbed hem. Lightweight enough to layer or wear alone, it skims the body without clinging. A worn shot shows fit; detail crops read the rib."], ["Composition & care", "100% Australian Merino wool, 17.5 micron · lightweight 150 gsm, knitted and finished in Wangara, Western Australia. Machine wash cold on a wool cycle, reshape and dry flat. Merino is naturally stable and resists odour — wash less, air more."], ["Delivery & returns", "Free carbon-neutral shipping on every order, dispatched within two business days. 30-day returns on unworn pieces — we cover the label. Each garment ships in recycled, plastic-free packaging."]];
function Accordion({
  items,
  className,
  initial
}) {
  const [open, setOpen] = React.useState(initial === undefined ? 0 : initial);
  return /*#__PURE__*/React.createElement("div", {
    className: "yue-faq " + (className || "")
  }, items.map(([q, a], i) => /*#__PURE__*/React.createElement("div", {
    className: "yue-faq__item",
    key: q
  }, /*#__PURE__*/React.createElement("button", {
    className: "yue-faq__q",
    "aria-expanded": open === i,
    onClick: () => setOpen(open === i ? -1 : i)
  }, /*#__PURE__*/React.createElement("span", null, q), /*#__PURE__*/React.createElement("span", {
    className: "yue-faq__sign"
  }, "+")), /*#__PURE__*/React.createElement("div", {
    className: "yue-faq__a",
    style: {
      maxHeight: open === i ? 320 : 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-faq__a-inner"
  }, a)))));
}
function ProductPage({
  onNavigate,
  onProduct
}) {
  const [color, setColor] = React.useState("natural");
  const [size, setSize] = React.useState(null);
  const [bag, setBag] = React.useState(false);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", {
    className: "yue-section scheme-2",
    style: {
      paddingTop: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-breadcrumbs",
    style: {
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => onNavigate("Home")
  }, "Home"), /*#__PURE__*/React.createElement("span", null, "/"), /*#__PURE__*/React.createElement("button", {
    onClick: () => onNavigate("Collections")
  }, "Collections"), /*#__PURE__*/React.createElement("span", null, "/"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--scheme-text)"
    }
  }, "The Rib Tank")), /*#__PURE__*/React.createElement("div", {
    className: "yue-pdp"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-pdp__stack"
  }, LEAD.map(g => /*#__PURE__*/React.createElement("div", {
    className: "yue-pdp__shot",
    key: g,
    style: {
      background: "var(--shingle-fawn-1)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/images/" + g,
    alt: "The Rib Tank"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "yue-pdp__shot yue-pdp__shot--flat",
    key: "flat",
    style: {
      background: "var(--shingle-fawn-1)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/images/" + COLOR_IMG[color],
    alt: "The Rib Tank — " + COLORS.find(c => c.id === color).label
  }))), /*#__PURE__*/React.createElement("div", {
    className: "yue-pdp__info"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Foundation"), /*#__PURE__*/React.createElement(Tag, {
    variant: "solid"
  }, "New")), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: "var(--h3)"
    }
  }, "The Rib Tank"), /*#__PURE__*/React.createElement("span", {
    className: "yue-pdp__price"
  }, "$140"), /*#__PURE__*/React.createElement("p", {
    className: "yue-pdp__desc"
  }, "A fine-gauge Australian Merino tank in a close vertical rib. One honest fibre, knitted light \u2014 the layer you reach for first."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-field-label"
  }, "Colour \u2014 ", COLORS.find(c => c.id === color).label), /*#__PURE__*/React.createElement("div", {
    className: "yue-colorrow"
  }, COLORS.map(c => /*#__PURE__*/React.createElement("button", {
    key: c.id,
    className: "yue-color",
    style: {
      background: c.hex
    },
    "aria-label": c.label,
    "aria-pressed": color === c.id,
    onClick: () => setColor(c.id)
  })))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "yue-field-label"
  }, "Size", size ? " — " + size : ""), /*#__PURE__*/React.createElement("div", {
    className: "yue-sizes"
  }, SIZES.map(s => /*#__PURE__*/React.createElement("button", {
    key: s,
    className: "yue-size",
    "aria-pressed": size === s,
    onClick: () => setSize(s)
  }, s)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    onClick: () => setBag(true),
    style: {
      width: "100%"
    }
  }, bag ? "Added to bag ✓" : size ? "Add to bag" : "Select a size")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-label)",
      fontVariantCaps: "small-caps",
      fontSize: "var(--text-small)",
      color: "var(--text-muted)",
      margin: 0,
      letterSpacing: ".03em"
    }
  }, "Free carbon-neutral shipping \xB7 30-day returns"), /*#__PURE__*/React.createElement(Accordion, {
    items: DETAILS,
    className: "yue-pdp__acc",
    initial: -1
  }))))), /*#__PURE__*/React.createElement("section", {
    className: "yue-section scheme-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-statement",
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "On this piece"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: "var(--h3)"
    }
  }, "Made to be worn, not stored."), /*#__PURE__*/React.createElement("p", null, "We designed the Rib Tank around a single question: what would you keep for ten years? The answer shaped everything \u2014 the gauge of the rib, the height of the neckline, the way it holds its shape wash after wash.")))), /*#__PURE__*/React.createElement("section", {
    className: "yue-section scheme-1",
    style: {
      paddingTop: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yue-head",
    style: {
      gap: 10,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "More to layer"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: "var(--h3)"
    }
  }, "The lightweight edit.")), /*#__PURE__*/React.createElement("div", {
    className: "yue-pgrid"
  }, RELATED.map(r => /*#__PURE__*/React.createElement(EditorialCard, {
    key: r.name,
    image: "../../assets/images/" + r.img,
    eyebrow: r.cat,
    title: r.name,
    meta: r.price,
    ratio: "4 / 5",
    href: "#",
    onClick: e => {
      e.preventDefault();
      onProduct && onProduct(r.name);
    }
  }))))));
}
window.ProductPage = ProductPage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ProductPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Tagline.jsx
try { (() => {
// YÙE website — Heritage tagline strip (Sunspel "British Luxury since 1860").
function Tagline({
  scheme = "scheme-1",
  children
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "yue-tagline " + scheme
  }, /*#__PURE__*/React.createElement("h2", null, children || "Australian Merino, for all seasons."));
}
window.Tagline = Tagline;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Tagline.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/TwoUp.jsx
try { (() => {
// YÙE website — Two-up full-bleed image blocks with shop labels (Sunspel split).
const {
  Button
} = window.YEDesignSystem_730568;
function TwoUp({
  items,
  onNavigate
}) {
  const data = items || [{
    img: "ad-life-golden.jpg",
    title: "Lightweight",
    to: "Collections"
  }, {
    img: "ad-studio-rail.jpg",
    title: "Knits",
    to: "Collections"
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "yue-twoup"
  }, data.map(it => /*#__PURE__*/React.createElement("div", {
    className: "yue-twoup__cell",
    key: it.title,
    onClick: () => onNavigate && onNavigate(it.to)
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/images/" + it.img,
    alt: it.title
  }), /*#__PURE__*/React.createElement("div", {
    className: "yue-twoup__cap"
  }, /*#__PURE__*/React.createElement("h3", null, it.title), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    style: {
      background: "rgba(255,255,255,0.92)",
      borderColor: "transparent"
    }
  }, "Shop ", it.title)))));
}
window.TwoUp = TwoUp;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/TwoUp.jsx", error: String((e && e.message) || e) }); }

__ds_ns.EditorialCard = __ds_scope.EditorialCard;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Textarea = __ds_scope.Textarea;

})();
