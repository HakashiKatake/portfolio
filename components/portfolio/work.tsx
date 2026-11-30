import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Database, Gamepad2, Layers3, Server } from "lucide-react";
import { projectCover, type EvidenceLink, type Experience, type PortfolioProject } from "@/lib/portfolio";

export function WorkingLinks({ links }: { links: EvidenceLink[] }) {
  if (!links.length) return null;
  return (
    <div className="evidence-links">
      {links.map(({ label, href }, index) => (
        <a className={index === 0 ? "button button-dark" : "button button-outline"} key={href} href={href}>
          {label} <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      ))}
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

export function ArchitectureDiagram() {
  return (
    <div className="architecture">
      <div className="architecture-head"><span>NebulaRealtime</span><span>System diagram</span></div>
      <div className="architecture-map">
        <svg className="architecture-route-svg" viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M85 65C198 65 205 102 300 102S404 65 515 65M300 102v68" />
          <circle cx="85" cy="65" r="6" /><circle cx="515" cy="65" r="6" /><circle cx="300" cy="170" r="6" />
        </svg>
        <ol className="architecture-flow" aria-label="Match data path">
          <li><Gamepad2 aria-hidden="true" size={20} /><span>Player input</span></li>
          <li className="architecture-server"><Server aria-hidden="true" size={21} /><span>Validate on tick</span></li>
          <li><Database aria-hidden="true" size={20} /><span>Match history</span></li>
        </ol>
        <div className="architecture-redis"><Layers3 aria-hidden="true" size={16} /><span>Redis coordination</span></div>
      </div>
      <div className="architecture-foot"><span>WebSocket input</span><span>Server authority</span><span>PostgreSQL</span></div>
    </div>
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
          <Image src="/assets/projects/fasteroid.png" alt="" fill sizes="(max-width: 720px) 94vw, 55vw" preload={lead} />
        </div>
      ) : nebula ? (
        <ArchitectureDiagram />
      ) : cover ? (
        <div className="feature-art">
          <Image src={cover.src} alt="" fill sizes="(max-width: 720px) 94vw, 45vw" />
        </div>
      ) : null}
      <div className="feature-caption">
        <div>
          <div className="feature-meta">{project.details?.status || project.status ? <span>{project.details?.status ?? project.status}</span> : null}<span>{project.engine}</span></div>
          <h3><Link className="feature-title-link" href={project.href}>{project.name}</Link></h3>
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
        <li key={id} id={`experience-${id}`} className="profile-entry">
          <div><h3>{role}</h3><p>{company} · {type}</p><p>{period}</p>{location ? <p>{location}</p> : null}</div>
          <div className="experience-detail">
            <p>{description}</p>
            {bullets?.length ? <ul>{bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul> : null}
            {links?.length ? <div className="timeline-links">{links.map(({ label, href }) => <Link key={href} href={href}>{label}<ArrowUpRight size={15} aria-hidden="true" /></Link>)}</div> : null}
          </div>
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
