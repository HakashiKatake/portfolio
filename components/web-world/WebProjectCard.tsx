import type { Project } from "@/components/types";
import WebLinkButton from "@/components/web-world/WebLinkButton";
import Reveal from "@/components/simple-site/Reveal";
import { resolveProjectId } from "@/lib/simple-site";
import { Card } from "pixel-retroui";
import { WEB_CARD_PROPS } from "@/components/web-world/theme";

interface ProjectCardProps {
  project: Project;
  hasCover: boolean;
  revealDelay?: number;
}

export default function WebProjectCard({ project, hasCover, revealDelay = 0 }: ProjectCardProps) {
  const slug = resolveProjectId(project);
  const linkPath = `/world/web/simple/projects/${slug}`;

  return (
    <Reveal delay={revealDelay}>
      <Card {...WEB_CARD_PROPS} className="web-world-retro-card web-world-project-card">
        <div className="web-world-media-frame" aria-hidden="true">
          {hasCover ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={project.cover} alt="" className="web-world-media-image" />
          ) : (
            <div className="web-world-media-fallback">
              <span>{project.name}</span>
            </div>
          )}
        </div>

        <div className="web-world-card-content">
          <p className="web-world-kicker">{project.year ?? "Year N/A"}</p>
          <h2 className="web-world-card-title">{project.name}</h2>
          <p className="web-world-card-text">{project.description}</p>
          <div className="web-world-meta-row">
            <span>{project.engine}</span>
            <span>{project.category}</span>
          </div>
          <WebLinkButton href={linkPath} variant="primary" className="web-world-card-button">
            View Project
          </WebLinkButton>
        </div>
      </Card>
    </Reveal>
  );
}
