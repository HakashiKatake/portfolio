import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { activityPhotos } from "@/components/portfolio/activity";
import { LeadMedia, ProjectMedia, remainingMedia } from "@/components/portfolio/media";
import { WorkingLinks } from "@/components/portfolio/work";
import { activities, activityLinks, activityProjects, activityTitle, projectMediaFor, projectsFor } from "@/lib/portfolio";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return activities.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = activities.find((item) => item.slug === slug);
  if (!event) return {};
  const [cover] = activityPhotos(event);
  return {
    title: activityTitle(event),
    description: event.summary,
    alternates: { canonical: `/events/${slug}` },
    ...(cover ? { openGraph: { images: [{ url: cover.src, alt: cover.alt }] } } : {}),
  };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const event = activities.find((item) => item.slug === slug);
  if (!event) notFound();
  const photos = activityPhotos(event);
  const media = { ...projectMediaFor(event), images: photos };
  const gallery = remainingMedia(media, photos[0]);
  const related = [...projectsFor("games"), ...projectsFor("software")].filter(({ href }) => activityProjects[slug]?.includes(href));
  const story = event.story?.split(/\n\s*\n/).filter(Boolean);

  return (
    <article className="container page-content detail-page">
      <Link href="/events" className="breadcrumb"><ArrowLeft size={17} aria-hidden="true" /> Events &amp; hackathons</Link>
      <LeadMedia clip={media.clips[0]} cover={photos[0]} photos={photos} />
      <header className="page-intro case-intro event-intro">
        <h1>{activityTitle(event)}</h1>
        {event.summary ? <p>{event.summary}</p> : null}
        <dl className="case-meta">
          {event.category ? <div><dt>Event type</dt><dd>{event.category}</dd></div> : null}
          {event.year ? <div><dt>Year</dt><dd>{event.year}</dd></div> : null}
        </dl>
        <WorkingLinks links={activityLinks(event)} />
      </header>
      <ProjectMedia media={{ ...gallery, title: gallery.clips.length ? gallery.title : "Event photos" }} />
      <div className="case-copy event-story">
        {story?.length ? <section><h2>Event notes</h2>{story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section> : null}
        {event.highlights?.length ? <section><h2>Highlights</h2><ul>{event.highlights.map((item) => <li key={item}>{item}</li>)}</ul></section> : null}
        {related.length ? <section><h2>Related projects</h2><ul>{related.map(({ href, name }) => <li key={href}><Link href={href}>{name}</Link></li>)}</ul></section> : null}
      </div>
    </article>
  );
}
