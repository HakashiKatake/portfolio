import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ChevronDown, Download } from "lucide-react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArchitectureDiagram, ExperienceList, WorkingLinks } from "./work";
import { EventPreview, GameJamList } from "./activity";
import { LeadMedia, ProjectMedia, remainingMedia } from "./media";
import { DocOrbitDiagram, GameDecisionDiagram } from "./portfolio-diagrams";
import { ProjectGallery } from "./project-gallery";
import { ProjectExhibit } from "./project-exhibit";
import { activities, activityProjects, activityTitle, gameJams, linksFor, projectCover, projectMediaFor, projectsFor, tracks, type PortfolioProject, type Track } from "@/lib/portfolio";

const projectTypes: Record<string, string> = {
  mobile: "Mobile", pc: "PC", gamejam: "Game Jam", personal: "Independent Project", tools: "Developer Tools",
  saas: "SaaS", ecommerce: "E-commerce", backend: "Backend", systems: "Systems",
  ai: "AI", fullstack: "Full Stack", automation: "Automation", devsecops: "DevSecOps", healthtech: "Health Tech",
};

export function TrackPage({ track }: { track: Track }) {
  const info = tracks[track];
  const projects = projectsFor(track);
  const bySlug = new Map(projects.map((project) => [project.slug, project]));
  const prioritized = [...new Set([...info.featured, ...bySlug.keys()])]
    .map((slug) => bySlug.get(slug))
    .filter((project) => project !== undefined);
  const collections = [
    { id: "professional-projects", title: "Professional Projects", description: track === "games" ? "Studio productions, from prototypes in playtesting to shipped games." : "Product development and freelance client work.", professional: true },
    { id: "personal-projects", title: track === "games" ? "Game Jams & Personal Projects" : "Hackathons & Personal Projects", description: track === "games" ? "Jam entries, team experiments, and games I built while learning new engines." : "Open-source tools, hackathon builds, and independent engineering projects.", professional: false },
  ].map(({ id, title, description, professional }) => ({
    id, title, description,
    entries: prioritized.filter((project) => (project.collection === "professional") === professional)
      .map((project, index) => {
        const jam = track === "games" ? gameJams.find(({ project: name }) => name === project.name) : undefined;
        const context = jam?.name ?? projectTypes[project.category] ?? project.category;
        return {
          slug: project.slug,
          searchText: [project.name, project.description, project.details?.summary, project.details?.role, project.role, project.engine, project.status, project.year, context, title, ...(project.tools ?? []), ...(project.tags ?? [])].filter(Boolean).join(" ").toLocaleLowerCase(),
          card: <ProjectExhibit project={project} context={context} lead={index === 0} preload={professional && index === 0} />,
        };
      }),
  }));

  return (
    <div className={`container page-content track-${track}`}>
      <section className="page-intro">
        <h1>{info.title}</h1>
        <p>{info.summary}</p>
        <nav className="track-actions" aria-label="Project collections">
          {collections.map(({ id, title }) => <Link key={id} className="collection-jump" href={`#${id}`}>{title} <ArrowDown size={16} aria-hidden="true" /></Link>)}
          <a className="inline-link" href={info.resume}>{info.resumeLabel} <Download size={17} aria-hidden="true" /></a>
        </nav>
      </section>
      <ProjectGallery collections={collections} />
      <section className="page-section" aria-labelledby="track-experience">
        <div className="section-heading"><h2 id="track-experience">Experience</h2></div>
        <ExperienceList items={info.experience} detailed />
      </section>
      <EventPreview track={track} title={track === "games" ? "Launches & workshops" : "Hackathons & showcases"} />
      {track === "games" ? <GameJamList /> : null}
    </div>
  );
}

export function projectMetadata(track: Track, slug: string): Metadata {
  const project = projectsFor(track).find((item) => item.slug === slug);
  if (!project) return {};
  const description = project.details?.summary ?? project.description;
  const cover = project.slug === "fasteroid" ? "/assets/projects/fasteroid.png" : projectCover(project)?.src;
  return {
    title: project.name,
    description,
    alternates: { canonical: project.href },
    openGraph: {
      title: project.name,
      description,
      url: project.href,
      images: cover ? [{ url: cover, alt: `Artwork for ${project.name}` }] : [{ url: "/portfolio/share.png", alt: "Saurabh Yadav, gameplay and software engineering" }],
    },
  };
}

function NebulaBenchmarks() {
  return (
    <section>
      <h2>Results from a local test</h2>
      <table className="benchmark-table">
        <thead><tr><th scope="col">Workload</th><th scope="col">Measured result</th></tr></thead>
        <tbody>
          <tr><td>HTTP health check</td><td>48,365 requests/s on one instance</td></tr>
          <tr><td>WebSocket connection batch</td><td>30 of 30 stayed connected</td></tr>
          <tr><td>WebSocket ping/pong</td><td>1.29 ms average, 13.91 ms p99</td></tr>
        </tbody>
      </table>
      <p className="benchmark-note">Local Docker Compose. The HTTP run used 100 connections over about 15 seconds. The ping test recorded 50 rounds. <a href="https://github.com/HakashiKatake/nebula-realtime/tree/main/benchmarks">Benchmark scripts and raw results</a>.</p>
    </section>
  );
}

function SocioConnectFlow() {
  return (
    <figure className="case-media">
      <ol className="publish-flow">
        <li><strong>Draft</strong><span>Start with a shared post.</span></li>
        <li><strong>Adapt</strong><span>Apply platform-specific overrides.</span></li>
        <li><strong>Schedule</strong><span>Queue publish jobs with retries.</span></li>
      </ol>
      <figcaption>Publishing workflow, from the shared composer to scheduled jobs.</figcaption>
    </figure>
  );
}

function GoStorageExcerpt() {
  return (
    <figure className="case-media">
      <pre className="source-excerpt"><code>{'if err := os.Rename(tempPath, path); err != nil {\n    os.Remove(tempPath)\n    return fmt.Errorf("failed to rename temp file: %w", err)\n}'}</code></pre>
      <figcaption>The final replacement step in <a href="https://github.com/HakashiKatake/go-json-database/blob/main/storage/engine.go#L127-L174">the storage engine</a>.</figcaption>
    </figure>
  );
}

function ProjectNotes({ project }: { project: PortfolioProject }) {
  const notes = [
    { title: "My responsibilities", items: project.responsibilities },
    { title: "Design & engineering concepts", items: project.learning?.concepts },
    { title: "Mechanics & implementation", items: project.learning?.mechanics },
    { title: "Challenges", items: project.learning?.challenges },
    { title: "Lessons learned", items: project.learning?.lessons },
    { title: "Outcomes & placements", items: project.learning?.results },
  ].filter(({ items }) => items?.length);
  const showOverview = project.details && project.details.summary !== project.description;
  if (!notes.length && !showOverview && !project.whatILearned && !project.dossier?.length) return null;

  return (
    <section className="page-section" aria-labelledby="development-title" id="development-notes">
      <div className="section-heading"><h2 id="development-title">Development notes</h2></div>
      {showOverview || project.whatILearned ? (
        <div className="case-copy project-notes-intro">
          {showOverview ? <p>{project.description}</p> : null}
          {project.whatILearned ? <p>{project.whatILearned}</p> : null}
          {project.slug === "nebula-realtime" ? <p className="benchmark-note">The figures below are from the original project notes. See the local test table above for the workloads and results supported by the published raw files.</p> : null}
        </div>
      ) : null}
      <div className="project-notes-grid">
        {[...notes.map((note) => ({ ...note, text: undefined })), ...(project.dossier ?? [])].map(({ title, items, text }, index) => (
          <details className="career-disclosure project-note" key={title} open={index === 0}>
            <summary>{title} <ChevronDown size={17} aria-hidden="true" /></summary>
            <div className="experience-detail">
              {text ? <p>{text}</p> : null}
              {items?.length ? <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul> : null}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

const relatedWriting: Record<string, { href: string; label: string }> = {
  docorbit: { href: "/blog/docorbit-walkthrough", label: "Read the documentation search walkthrough" },
  "chicken-panic": { href: "/blog/chicken-panic-playtesting", label: "Read the playtesting devlog" },
  "the-keyhole": { href: "/blog/infinite-dread", label: "Read the procedural horror devlog" },
  fasteroid: { href: "/blog/fasteroid-closed-test-to-launch", label: "Read the closed test to launch write-up" },
  "looming-shadows": { href: "/blog/looming-shadows-platformer-pivot", label: "Read the platformer design retrospective" },
};

export function CasePage({ track, slug }: { track: Track; slug: string }) {
  const project = projectsFor(track).find((item) => item.slug === slug);
  if (!project) notFound();
  const details = project.details;
  const article = relatedWriting[slug];
  const isNebula = slug === "nebula-realtime";
  const displayRole = details?.role ?? project.role;
  const relatedEvents = activities.filter((activity) => activityProjects[activity.slug]?.includes(project.href));
  const media = projectMediaFor(project);
  const cover = projectCover(project);
  const gallery = remainingMedia(media, cover);
  const hasGallery = gallery.images.length > 0 || gallery.clips.length > 0;
  const hasNotes = details || project.whatILearned || project.responsibilities?.length || project.learning || project.dossier?.length;

  return (
    <div className="container page-content project-case">
      <Link className="breadcrumb" href={`/${track}`}><ArrowLeft size={16} aria-hidden="true" /> {tracks[track].name}</Link>
      <LeadMedia clip={media.clips[0]} cover={cover} photos={media.images} />
      <header className="case-header">
        <div className="page-intro case-intro">
          <h1 className={media.icon ? "case-title-with-icon" : undefined}>
            {media.icon ? <Image src={media.icon.src} alt="" width={72} height={72} /> : null}
            {project.name}
          </h1>
          <p>{details?.summary ?? project.description}</p>
          <WorkingLinks links={linksFor(project)} />
          {media.clips.length || hasGallery || hasNotes ? <div className="case-jumps">
            {media.clips.length ? <Link href="#project-lead-media" className="inline-link">Watch video <ArrowRight size={16} aria-hidden="true" /></Link> : null}
            {hasGallery ? <Link href="#project-media" className="inline-link">{gallery.title} <ArrowRight size={16} aria-hidden="true" /></Link> : null}
            {hasNotes ? <Link href="#development-notes" className="inline-link">Development notes <ArrowRight size={16} aria-hidden="true" /></Link> : null}
          </div> : null}
        </div>
        <div className="case-facts">
          <dl className="case-meta">
            {displayRole ? <div><dt>Role</dt><dd>{displayRole}</dd></div> : null}
            {details?.status || project.status ? <div><dt>Status</dt><dd>{details?.status ?? project.status}</dd></div> : null}
            <div><dt>Technology</dt><dd>{project.engine}</dd></div>
            {project.platform?.length ? <div><dt>Platform</dt><dd>{project.platform.join(" · ")}</dd></div> : null}
            {project.teamSize ? <div><dt>Team size</dt><dd>{project.teamSize} {project.teamSize === 1 ? "person" : "people"}</dd></div> : null}
            {project.engagement && !project.teamSize ? <div><dt>Context</dt><dd>{project.engagement === "personal" ? "Personal project" : "Team project"}</dd></div> : null}
            {project.year ? <div><dt>Year</dt><dd>{project.year}</dd></div> : null}
          </dl>
          {project.tools?.length ? <p className="case-tools"><strong>Tools</strong> {project.tools.join(" · ")}</p> : null}
          {project.tags?.length ? <p className="case-tools"><strong>Topics</strong> {project.tags.join(" · ")}</p> : null}
        </div>
      </header>
      {isNebula ? (
        <figure className="case-media"><ArchitectureDiagram /><figcaption>Simplified match flow. Redis coordinates matchmaking and messaging. Background workers persist match history.</figcaption></figure>
      ) : cover && slug === "fasteroid" ? (
        <figure className="case-media">
          <div className="case-gameplay">
            <div className="case-image"><Image src="/portfolio/media/fasteroid-gameplay.webp" alt="Fasteroid gameplay on Android" fill sizes="(max-width: 720px) 45vw, 30vw" /></div>
            <div className="case-image"><Image src="/portfolio/media/fasteroid-menu.webp" alt="The Fasteroid title screen with a pixel-art Earth and a high score" fill sizes="(max-width: 720px) 45vw, 30vw" /></div>
          </div>
          <figcaption>Fasteroid gameplay and main menu on Android.</figcaption>
        </figure>
      ) : slug === "knight-spade" || slug === "terrific-traffic" ? (
        <GameDecisionDiagram slug={slug} />
      ) : slug === "docorbit" ? (
        <DocOrbitDiagram />
      ) : slug === "socioconnect" ? (
        <SocioConnectFlow />
      ) : slug === "go-json-db" ? (
        <GoStorageExcerpt />
      ) : null}
      <div className="case-copy">
        {details?.sections.map(({ title, text }) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
        {isNebula ? <NebulaBenchmarks /> : null}
      </div>
      <ProjectMedia media={gallery} />
      {article ? (
        <Link className="inline-link" href={article.href}>
          {article.label} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      ) : null}
      <ProjectNotes project={project} />
      {relatedEvents.length ? <section className="page-section">
        <div className="section-heading"><h2>Events &amp; recognition</h2></div>
        <ul className="writing-list">{relatedEvents.map((event) => <li key={event.slug}><Link href={`/events/${event.slug}`}>{activityTitle(event)} <ArrowRight size={17} aria-hidden="true" /></Link></li>)}</ul>
      </section> : null}
      <div className="case-next"><Link className="inline-link" href={`/${track}#${project.collection === "professional" ? "professional-projects" : "personal-projects"}`}>More {track === "games" ? "games" : "software projects"} <ArrowRight size={17} aria-hidden="true" /></Link></div>
    </div>
  );
}
