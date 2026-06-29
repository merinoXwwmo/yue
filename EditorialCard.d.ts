import * as React from "react";

/**
 * YÙE EditorialCard — image-led card for collections, products, and journal entries.
 */
export interface EditorialCardProps {
  /** Image URL. */
  image?: string;
  imageAlt?: string;
  /** CSS aspect-ratio for the media. @default "4 / 5" */
  ratio?: string;
  /** Small uppercase kicker above the title. */
  eyebrow?: string;
  /** Optional node pinned to the top-left of the media (e.g. a <Tag/>). */
  tag?: React.ReactNode;
  title?: React.ReactNode;
  /** Secondary line — price, date, category. */
  meta?: React.ReactNode;
  /** Short editorial excerpt (journal). */
  excerpt?: React.ReactNode;
  /** Render as a link with a subtle image-zoom hover. */
  href?: string;
  className?: string;
}

export function EditorialCard(props: EditorialCardProps): JSX.Element;
