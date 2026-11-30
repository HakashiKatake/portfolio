import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// Adapted for this portfolio from React Bits Accordion Gallery
// https://reactbits.dev/components/accordion-gallery
type GalleryItem = {
  href: string;
  title: string;
  caption: string;
  media: ReactNode;
};

export function AccordionGallery({ items }: { items: GalleryItem[] }) {
  return (
    <ul className="work-accordion" aria-label="Selected project previews">
      {items.map(({ href, title, caption, media }) => (
        <li className="work-accordion-panel" key={href}>
          <article>
            <div className="work-accordion-media" aria-hidden="true">{media}</div>
            <div className="work-accordion-caption">
              <h3><Link href={href}>{title} <ArrowUpRight size={17} aria-hidden="true" /></Link></h3>
              <p>{caption}</p>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
