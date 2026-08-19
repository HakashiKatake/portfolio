import { Bubble, Card } from "pixel-retroui";
import { notFound } from "next/navigation";
import WebPageIntro from "@/components/web-world/WebPageIntro";
import Reveal from "@/components/simple-site/Reveal";
import WebLinkButton from "@/components/web-world/WebLinkButton";
import { getWebData } from "@/data/loader";
import {
  getProjectById,
  getSortedProjects,
  isPublicAssetAvailable,
  resolveProjectId,
} from "@/lib/simple-site";
import { WEB_CARD_PROPS, WEB_THEME } from "@/components/web-world/theme";

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  const data = getWebData();
  return getSortedProjects(data).map((project) => ({ id: resolveProjectId(project) }));
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  const data = getWebData();
  const project = getProjectById(data, id);

  if (!project) {
    notFound();
  }

  const hasCover = isPublicAssetAvailable(project.cover);
  const learning = project.learning;
  const engagement = project.engagement ?? (project.teamSize && project.teamSize > 1 ? "team" : "personal");
  const learningSections = [
    { title: "Technical Concepts", items: learning?.concepts ?? [] },
    { title: "Engineering Challenges", items: learning?.challenges ?? [] },
    { title: "Architecture & Features", items: learning?.mechanics ?? [] },
    { title: "Key Learnings", items: learning?.lessons ?? [] },
    { title: "Outcomes & Impact", items: learning?.results ?? [] },
  ].filter((section) => section.items.length > 0);

  return (
    <div>
      <WebPageIntro
        label="Project Detail"
        title={project.name}
        summary={project.description}
        aside={
          <div className="web-world-timeline">
            <p>{project.year ? `Shipped ${project.year}` : "Year unavailable"}</p>
            <p>{project.engine}</p>
            <p>{project.category}</p>
            <WebLinkButton href="/world/web/simple/projects" variant="primary">
              Back to Projects
            </WebLinkButton>
          </div>
        }
      />

      <section className="web-world-section">
        <Reveal>
          <Card {...WEB_CARD_PROPS} className="web-world-retro-card">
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
          </Card>
        </Reveal>
      </section>

      <section className="web-world-section web-world-two-col">
        <Reveal>
          <Card {...WEB_CARD_PROPS} className="web-world-retro-card">
            <div className="web-world-card-content">
              <h2 className="web-world-section-title">Technical Summary</h2>
              <div className="web-world-strip">
                <div className="web-world-strip-row">
                  <span>Stack</span>
                  <span>{project.engine}</span>
                </div>
                <div className="web-world-strip-row">
                  <span>Platform</span>
                  <span>{(project.platform ?? []).join(", ") || "Not specified"}</span>
                </div>
                <div className="web-world-strip-row">
                  <span>Role</span>
                  <span>{project.role ?? "Not specified"}</span>
                </div>
                <div className="web-world-strip-row">
                  <span>Technologies</span>
                  <span>{(project.tools ?? []).join(", ") || "Not specified"}</span>
                </div>
                <div className="web-world-strip-row">
                  <span>Context</span>
                  <span>{engagement === "team" ? "Team Project" : "Personal Project"}</span>
                </div>
                {project.teamSize ? (
                  <div className="web-world-strip-row">
                    <span>Team Size</span>
                    <span>{project.teamSize}</span>
                  </div>
                ) : null}
              </div>

              {project.responsibilities?.length ? (
                <div className="web-world-learning-block">
                  <h3 className="web-world-kicker">Key Responsibilities</h3>
                  <ul className="web-world-article-list">
                    {project.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.1}>
          <Card {...WEB_CARD_PROPS} className="web-world-retro-card">
            <div className="web-world-card-content">
              <h2 className="web-world-section-title">Project Insights</h2>
              {project.whatILearned ? (
                <Bubble
                  direction="right"
                  bg={WEB_THEME.bubbleBg}
                  textColor={WEB_THEME.text}
                  borderColor={WEB_THEME.border}
                  className="web-world-detail-bubble"
                >
                  {project.whatILearned}
                </Bubble>
              ) : null}

              {learningSections.length ? (
                <div className="web-world-learning-grid">
                  {learningSections.map((section) => (
                    <div key={section.title} className="web-world-learning-block">
                      <h3 className="web-world-kicker">{section.title}</h3>
                      <ul className="web-world-article-list">
                        {section.items.map((item) => (
                          <li key={`${section.title}-${item}`}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : !project.whatILearned ? (
                <p className="web-world-card-text">No detailed insights added for this project yet.</p>
              ) : null}

              <h3 className="web-world-kicker">Project Links</h3>
              <div className="web-world-button-row">
                {project.links?.demo ? (
                  <WebLinkButton href={project.links.demo} variant="primary" newTab>
                    Live Demo
                  </WebLinkButton>
                ) : null}
                {project.links?.store ? (
                  <WebLinkButton href={project.links.store} newTab>
                    Production Site
                  </WebLinkButton>
                ) : null}
                {project.github || project.links?.github ? (
                  <WebLinkButton href={project.github || project.links?.github!} newTab>
                    Source Code
                  </WebLinkButton>
                ) : null}
                {project.linkedin || project.links?.linkedin ? (
                  <WebLinkButton href={project.linkedin || project.links?.linkedin!} newTab>
                    LinkedIn Post
                  </WebLinkButton>
                ) : null}
                {!project.links?.demo && !project.links?.store && !project.github && !project.linkedin && !project.links?.github && !project.links?.linkedin ? (
                  <p className="web-world-card-text">No external links available.</p>
                ) : null}
              </div>
            </div>
          </Card>
        </Reveal>
      </section>
    </div>
  );
}
