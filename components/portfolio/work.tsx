import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { RealtimeFlow } from "./project-evidence";
import { projectCover, type EvidenceLink, type Experience, type PortfolioProject } from "@/lib/portfolio";

export function WorkingLinks({ links, compact = false }: { links: EvidenceLink[]; compact?: boolean }) {
  if (!links.length) return null;
  const visible = compact && links.length > 2 ? links.slice(0, 1) : links;
  const more = links.slice(visible.length);

  return (
    <div className="evidence-links">
      {visible.map(({ label, href }, index) => (
        <a className={index === 0 ? "button button-dark" : "button button-outline"} key={href} href={href}>
          {label} <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      ))}
      {more.length ? (
        <details className="extra-evidence">
          <summary>More project links</summary>
          <ul>
            {more.map(({ label, href }) => <li key={href}><a href={href}>{label} <ArrowUpRight size={15} aria-hidden="true" /></a></li>)}
          </ul>
        </details>
      ) : null}
    </div>
  );
}

export function ProjectRow({ project }: { project: PortfolioProject }) {
  const preview = projectCover(project);
  return (
    <li>
      <Link className="project-row" href={project.href}>
        <span className="project-row-info">
          {preview ? <span className="project-thumbnail"><Image src={preview.src} alt="" fill sizes="104px" /></span> : null}
          <span className="project-row-label"><strong>{project.name}</strong><span>{project.details?.status ?? project.status ?? project.engine}</span></span>
        </span>
        <span className="project-row-summary">{project.details?.summary ?? project.description}</span>
        <span className="project-row-end"><span>{project.year}</span><ArrowRight size={19} aria-hidden="true" /></span>
      </Link>
    </li>
  );
}

export function ProjectFeature({ project, lead = false }: { project: PortfolioProject; lead?: boolean }) {
  const cover = projectCover(project);
  const fasteroid = project.slug === "fasteroid";
  const nebula = project.slug === "nebula-realtime";

  return (
    <article className="project-feature">
      {fasteroid ? (
        <div className="feature-art fasteroid-art">
          <Image src="/portfolio/media/fasteroid-gameplay.webp" alt="" fill sizes="(max-width: 720px) 94vw, 55vw" preload={lead} />
        </div>
      ) : nebula ? (
        <RealtimeFlow compact />
      ) : cover ? (
        <div className="feature-art">
          <Image src={cover.src} alt="" fill sizes="(max-width: 720px) 94vw, 45vw" />
        </div>
      ) : null}
      <div className="feature-caption">
        <div>
          <div className="feature-meta">{project.details?.status || project.status ? <span>{project.details?.status ?? project.status}</span> : null}<span>{project.engine}</span></div>
          <h3><Link className="feature-title-link" href={project.href}>{project.name}</Link></h3>
          {project.details?.role || project.role ? <p className="feature-role">{project.details?.role ?? project.role}</p> : null}
          <p>{project.details?.summary ?? project.description}</p>
        </div>
        <span className="feature-arrow" aria-hidden="true"><ArrowUpRight size={25} /></span>
      </div>
    </article>
  );
}

export function ExperienceList({ items, detailed = false }: { items: Experience[]; detailed?: boolean }) {
  if (detailed) return (
    <ul className="project-list">
      {items.map(({ id, role, company, type, period, location, description, bullets, links }) => (
        <li key={id} id={`experience-${id}`} className="experience-entry">
          <details>
            <summary>
              <span className="experience-role"><strong>{role}</strong><span>{company} · {type}</span></span>
              <span>{period}</span>
              <ChevronDown size={19} aria-hidden="true" />
              <span className="experience-contribution">{description}</span>
            </summary>
            <div className="experience-detail">
              {location ? <p>{location}</p> : null}
              {bullets?.length ? <ul>{bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul> : null}
              {links?.length ? <div className="timeline-links">{links.map(({ label, href }) => <Link key={href} href={href}>{label}<ArrowUpRight size={15} aria-hidden="true" /></Link>)}</div> : null}
            </div>
          </details>
        </li>
      ))}
    </ul>
  );

  return (
    <ul className="experience-list">
      {items.map(({ id, role, company, period, description }) => (
        <li key={id}>
          <div><h3>{role}</h3><p>{company}</p></div>
          <p>{description}</p>
          <span>{period}</span>
        </li>
      ))}
    </ul>
  );
}
