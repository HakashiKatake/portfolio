import { Card, ProgressBar } from "pixel-retroui";
import WebPageIntro from "@/components/web-world/WebPageIntro";
import WebProjectCard from "@/components/web-world/WebProjectCard";
import WebLinkButton from "@/components/web-world/WebLinkButton";
import AchievementCard from "@/components/AchievementCard";
import Reveal from "@/components/simple-site/Reveal";
import { StatsInfographic } from "@/components/svg/StatsInfographic";
import { TechStackGrid } from "@/components/svg/TechStackGrid";
import { SkillRadar } from "@/components/svg/SkillRadar";
import { getWebData } from "@/data/loader";
import {
  getFeaturedProjects,
  isPublicAssetAvailable,
} from "@/lib/simple-site";
import { WEB_CARD_PROPS, WEB_THEME } from "@/components/web-world/theme";

export default function WebSimpleHomePage() {
  const data = getWebData();
  const featuredProjects = getFeaturedProjects(data).slice(0, 6);
  const resumeHighlights = data.resumeHighlights ?? [];
  const hireMe = data.hireMe;
  const introImage = data.about.avatar && isPublicAssetAvailable(data.about.avatar) ? data.about.avatar : null;

  const totalProjects = data.projects?.length ?? 0;
  
  const statsData = [
    { label: "Projects", value: totalProjects, icon: "💻" },
    { label: "Featured", value: featuredProjects.filter(p => p.featured).length, icon: "⭐" },
    { label: "Full-Stack", value: data.projects?.filter(p => p.category === "saas" || p.category === "ecommerce").length ?? 0, icon: "🚀" },
    { label: "Backend", value: data.projects?.filter(p => p.category === "backend" || p.category === "systems").length ?? 0, icon: "⚡" },
  ];

  // Tech stack from projects
  const technologies = new Set<string>();
  data.projects?.forEach((p) => {
    p.tools?.forEach((tool) => technologies.add(tool));
  });
  const techArray = Array.from(technologies).slice(0, 24);

  return (
    <div>
      <WebPageIntro
        label="Engineering Hub"
        title={`${data.meta?.title ?? data.title}`}
        summary={data.about.bio}
        asideClassName="web-world-intro-aside-image"
        aside={
          <div className="web-world-intro-image-slot">
            {introImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={introImage} alt={`${data.name} portrait`} className="web-world-intro-image" />
            ) : (
              <div className="web-world-intro-image-empty" aria-hidden="true" />
            )}
          </div>
        }
      />

      {/* Key Achievements & Recognition */}
      {data.achievements && data.achievements.length > 0 && (
        <section className="web-world-section">
          <Reveal>
            <div className="web-world-section-head">
              <h2 className="web-world-section-title">Key Achievements & Milestones</h2>
            </div>
          </Reveal>

          <div className="web-world-grid web-world-grid-cols-2">
            {data.achievements.map((achievement, index) => (
              <AchievementCard
                key={achievement.id ?? achievement.title}
                achievement={achievement}
                variant="web"
                revealDelay={index * 0.08}
              />
            ))}
          </div>
        </section>
      )}

      {/* Featured Projects */}
      <section className="web-world-section">
        <Reveal>
          <div className="web-world-section-head">
            <h2 className="web-world-section-title">Featured Projects</h2>
            <WebLinkButton href="/world/web/simple/projects">Browse All Projects</WebLinkButton>
          </div>
        </Reveal>

        <div className="web-world-grid web-world-grid-cols-3">
          {featuredProjects.map((project, index) => (
            <WebProjectCard
              key={project.id ?? project.name}
              project={project}
              hasCover={isPublicAssetAvailable(project.cover)}
              revealDelay={index * 0.06}
            />
          ))}
        </div>
      </section>

      {/* Tech Stack with Icons */}
      {techArray.length > 0 && (
        <section className="web-world-section">
          <Reveal>
            <h2 className="web-world-section-title">Technology Stack</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Card {...WEB_CARD_PROPS} className="web-world-retro-card">
              <TechStackGrid technologies={techArray} color={WEB_THEME.border} />
            </Card>
          </Reveal>
        </section>
      )}

      {/* Skills Radar */}
      {data.skills && data.skills.length > 0 && (
        <section className="web-world-section">
          <Reveal>
            <h2 className="web-world-section-title">Core Competencies</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Card {...WEB_CARD_PROPS} className="web-world-retro-card">
              <SkillRadar skills={data.skills} color={WEB_THEME.border} />
            </Card>
          </Reveal>
        </section>
      )}

      {hireMe ? (
        <section className="web-world-section">
          <Reveal>
            <h2 className="web-world-section-title">{hireMe.heading}</h2>
          </Reveal>

          <div className="web-world-two-col">
            <Reveal>
              <Card {...WEB_CARD_PROPS} className="web-world-retro-card">
                <div className="web-world-card-content">
                  <p className="web-world-kicker">Availability</p>
                  <p className="web-world-card-text">{hireMe.availability}</p>
                  {hireMe.mode ? <p className="web-world-card-text">{hireMe.mode}</p> : null}
                  <div className="web-world-button-row">
                    <WebLinkButton href="/world/web/simple/contact" variant="primary">
                      Get In Touch
                    </WebLinkButton>
                  </div>
                </div>
              </Card>
            </Reveal>

            <div className="web-world-grid web-world-grid-cols-2">
              {hireMe.services.slice(0, 4).map((service, index) => (
                <Reveal key={service.title} delay={index * 0.05}>
                  <Card {...WEB_CARD_PROPS} className="web-world-retro-card">
                    <div className="web-world-card-content">
                      <p className="web-world-kicker">{service.title}</p>
                      <p className="web-world-card-text">{service.details}</p>
                    </div>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
