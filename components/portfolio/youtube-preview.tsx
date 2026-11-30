"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

export function YouTubePreview({ id, poster, title, vertical }: { id: string; poster?: string; title: string; vertical?: boolean }) {
  const [active, setActive] = useState(false);

  return (
    <div className={`youtube-preview${vertical ? " youtube-preview--vertical" : ""}`}>
      {active ? (
        <iframe
          ref={(frame) => { frame?.focus(); }}
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button type="button" aria-label={`Play ${title}`} onClick={() => setActive(true)}>
          {poster ? <Image src={poster} alt="" fill sizes={vertical ? "260px" : "(max-width: 720px) 94vw, 58vw"} /> : null}
          <span className="youtube-play"><Play size={22} aria-hidden="true" /></span>
        </button>
      )}
    </div>
  );
}
