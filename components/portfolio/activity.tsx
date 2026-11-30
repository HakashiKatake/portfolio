import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { activities, activityProjects, activityTitle, gameJams, projectsFor, type Activity, type Media, type Track } from "@/lib/portfolio";
import { isPublicAssetAvailable } from "@/lib/simple-site";

const photoDescriptions: Record<string, string> = {
  "unityxgoogle.jpeg": "Fasteroid exhibition stand and game materials",
  "unityxgoogle2.jpeg": "Saurabh with his certificate in front of the Fasteroid exhibition stand",
  "godotclg.jpeg": "Students working through the Godot peer mentoring session",
  "godotclg2.jpeg": "Saurabh teaching at the Godot peer mentoring session",
  "godot.jpeg": "Classroom during the Thakur College Godot workshop",
  "godot2.jpeg": "Students working on the Godot build at Thakur College",
  "fasteroid.jpeg": "Fasteroid’s public Google Play listing",
  "summerhacks.jpeg": "SummerHacks 2026 winners announcement featuring the Aura team",
  "meta.jpeg": "Photo from the Meta PyTorch OpenEnv Hackathon",
  "pandoai.jpeg": "The PandoAI team together at Demo Day",
  "pandoai2.jpeg": "PandoAI product homepage and dashboard preview",
  "trophy.jpeg": "Trophy from Saurabh’s college recognition",
  "mtw.jpeg": "Group photo from Mumbai Tech Week 2025",
};

export function activityPhotos(activity: Activity): Media[] {
  return (activity.images ?? []).filter(isPublicAssetAvailable).map((src) => {
    const description = photoDescriptions[src.split("/").at(-1) ?? ""] ?? activityTitle(activity);
    return { src, alt: description, caption: description };
  });
}

export { PhotoGallery } from "./photo-gallery";

export function EventGrid({ events, feature = false }: { events: Activity[]; feature?: boolean }) {
  const projects = [...projectsFor("games"), ...projectsFor("software")];
  return (
    <div className={`event-grid${feature ? " event-grid--feature" : ""}`}>
      {events.map((event) => {
        const [photo] = activityPhotos(event);
        const related = projects.filter(({ href }) => activityProjects[event.slug]?.includes(href));
        return (
          <article className="event-item" key={event.slug}>
            {photo ? <div className="event-image"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 94vw, 45vw" /></div> : null}
            <div className="event-item-copy">
              <p>{event.category} {event.year ? <span>· {event.year}</span> : null}</p>
              <h3><Link href={`/events/${event.slug}`}>{activityTitle(event)} <ArrowUpRight size={18} aria-hidden="true" /></Link></h3>
              <p>{event.summary}</p>
              {related.length ? (
                <div className="event-project-links">
                  {related.map(({ href, name }) => <Link className="inline-link" href={href} key={href}>{name} <ArrowUpRight size={15} aria-hidden="true" /></Link>)}
                </div>
              ) : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function EventPreview({ track, title = "Events & milestones", limit }: { track?: Track; title?: string; limit?: number }) {
  const events = track ? activities.filter((event) => event.track === track) : activities;
  const selected = limit ? events.slice(0, limit) : events;
  return (
    <section className="page-section" aria-labelledby="event-preview-title">
      <div className="section-heading">
        <h2 id="event-preview-title">{title}</h2>
        <Link className="inline-link" href="/events">All events <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div>
      <EventGrid events={selected} />
    </section>
  );
}

export function GameJamList() {
  const games = projectsFor("games");
  return (
    <section className="page-section" id="game-jams" aria-labelledby="game-jams-title">
      <div className="section-heading"><h2 id="game-jams-title">Game jam log</h2></div>
      <ul className="project-list jam-list">
        {gameJams.map((jam) => {
          const project = games.find(({ name }) => name === jam.project);
          return (
            <li key={jam.project}>
              <div className="jam-row">
                <div>
                  <h3>{project ? <Link href={project.href}>{jam.project}</Link> : jam.project}</h3>
                  <p>{jam.name}{jam.year ? ` · ${jam.year}` : ""}</p>
                </div>
                <p>{[jam.role, jam.result].filter(Boolean).join(" · ")}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
