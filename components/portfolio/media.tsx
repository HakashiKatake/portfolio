import { YouTubePreview } from "./youtube-preview";
import { PhotoGallery } from "./activity";
import type { Media, projectMediaFor } from "@/lib/portfolio";

type MediaCollection = ReturnType<typeof projectMediaFor>;
type Clip = MediaCollection["clips"][number];

function MediaVideo({ clip, poster, lead = false }: { clip: Clip; poster?: string; lead?: boolean }) {
  if ("youtubeId" in clip) {
    return (
      <figure className={lead ? "detail-lead media-video" : "media-video"} id={lead ? "project-lead-media" : undefined}>
        <YouTubePreview id={clip.youtubeId} title={clip.title} poster={clip.poster ?? poster} vertical={clip.vertical} />
        <figcaption>{clip.title} · <a href={`https://www.youtube.com/watch?v=${clip.youtubeId}`}>Watch on YouTube</a></figcaption>
      </figure>
    );
  }

  return (
    <figure className={lead ? "detail-lead media-video" : "media-video"} id={lead ? "project-lead-media" : undefined}>
      <video controls preload="none" playsInline poster={clip.poster ?? poster} aria-label={clip.title} muted>
        <source src={clip.src} type="video/mp4" />
      </video>
      <figcaption>{clip.title} · <a href={clip.src}>Open video file</a></figcaption>
    </figure>
  );
}

export function LeadMedia({ clip, cover, photos = [] }: { clip?: Clip; cover?: Media; photos?: Media[] }) {
  if (clip) return <MediaVideo clip={clip} poster={cover?.src} lead />;
  if (!cover) return null;

  return (
    <div className="detail-lead" id="project-lead-media">
      <PhotoGallery lead photos={[cover, ...photos.filter(({ src }) => src !== cover.src)]} />
    </div>
  );
}

export function remainingMedia(media: MediaCollection, cover?: Media): MediaCollection {
  const clips = media.clips.slice(1);
  const images = media.clips.length ? media.images : media.images.filter(({ src }) => src !== cover?.src);
  return { ...media, clips, images, title: clips.length ? (images.length ? "Screenshots & video" : "Video") : "Screenshots" };
}

export function ProjectMedia({ media }: { media: MediaCollection }) {
  if (!media.images.length && !media.clips.length) return null;

  return (
    <section className="page-section media-gallery" id="project-media" aria-labelledby="project-media-title">
      <div className="section-heading"><h2 id="project-media-title">{media.title}</h2></div>
      {media.clips.length ? <div className="clip-grid">
        {media.clips.map((clip) => <MediaVideo clip={clip} key={"src" in clip ? clip.src : clip.youtubeId} />)}
      </div> : null}
      {media.images.length ? <PhotoGallery photos={media.images} /> : null}
      {media.source ? <p className="media-source"><a href={media.source}>Original project media</a></p> : null}
    </section>
  );
}
