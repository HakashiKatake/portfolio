"use client";

import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/counter.css";
import type { Media } from "@/lib/portfolio";

export function GalleryLightbox({ photos, index, close }: { photos: Media[]; index: number; close: () => void }) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <Lightbox
      open
      close={close}
      index={index}
      slides={photos.map(({ src, alt, caption, width, height }) => ({ src, alt, description: caption, width, height }))}
      plugins={photos.length > 1 ? [Captions, Counter] : [Captions]}
      captions={{ descriptionTextAlign: "center", descriptionMaxLines: 2 }}
      controller={{ closeOnBackdropClick: true, aria: true }}
      carousel={{ finite: true, preload: 1 }}
      animation={reducedMotion ? { fade: 0, swipe: 0 } : undefined}
      styles={{ container: { backgroundColor: "var(--deep)" } }}
      labels={{ Lightbox: "Photo viewer", Close: "Close photo viewer", Previous: "Previous photo", Next: "Next photo" }}
    />
  );
}
