"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { useRef, useState, type MouseEvent } from "react";
import type { Media } from "@/lib/portfolio";

const GalleryLightbox = dynamic(() => import("./gallery-lightbox").then((module) => module.GalleryLightbox), { ssr: false });

export function PhotoGallery({ photos, lead = false }: { photos: Media[]; lead?: boolean }) {
  const [index, setIndex] = useState<number | null>(null);
  const trigger = useRef<HTMLAnchorElement | null>(null);
  const portraits = !lead && photos.length > 2 && photos.every(({ width, height }) => width && height && height > width * 1.35);

  function openPhoto(event: MouseEvent<HTMLAnchorElement>, nextIndex: number) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    trigger.current = event.currentTarget;
    setIndex(nextIndex);
  }

  function closePhoto() {
    setIndex(null);
    requestAnimationFrame(() => trigger.current?.focus());
  }

  return (
    <>
      <div className={`photo-gallery${lead || photos.length === 1 ? " photo-gallery--single" : ""}${portraits ? " photo-gallery--portrait" : ""}`}>
        {(lead ? photos.slice(0, 1) : photos).map(({ src, alt, caption }, i) => (
          <figure key={src}>
            <a href={src} className="photo-frame" onClick={(event) => openPhoto(event, i)} aria-haspopup="dialog">
              <Image src={src} alt={alt} fill sizes={lead ? "(max-width: 720px) 95vw, 83vw" : portraits ? "(max-width: 700px) 45vw, 22vw" : "(max-width: 640px) 93vw, 48vw"} preload={lead} />
              <span className="photo-expand" aria-hidden="true"><Maximize2 size={17} /></span>
            </a>
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
      {index !== null ? <GalleryLightbox photos={photos} index={index} close={closePhoto} /> : null}
    </>
  );
}
