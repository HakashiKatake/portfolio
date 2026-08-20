import { Card, ProgressBar } from "pixel-retroui";
import PageIntro from "@/components/simple-site/PageIntro";
import ProjectCard from "@/components/simple-site/ProjectCard";
import BlogCard from "@/components/simple-site/BlogCard";
import RetroLinkButton from "@/components/simple-site/RetroLinkButton";
import TestimonialCarousel from "@/components/simple-site/TestimonialCarousel";
import AchievementCard from "@/components/AchievementCard";
import Reveal from "@/components/simple-site/Reveal";
import { StatsInfographic } from "@/components/svg/StatsInfographic";
import { ProjectCategoryPie } from "@/components/svg/ProjectCategoryPie";
import { SkillRadar } from "@/components/svg/SkillRadar";
import { TechStackGrid } from "@/components/svg/TechStackGrid";
import { getGameData } from "@/data/loader";
import {
  getFeaturedProjects,
  getProjectStats,
  getSortedBlogs,
  isPublicAssetAvailable,
} from "@/lib/simple-site";
import { RETRO_CARD_PROPS, RETRO_THEME } from "@/components/simple-site/theme";

export default function GameSimpleHomePage() {
  const data = getGameData();
  const featuredProjects = getFeaturedProjects(data).slice(0, 6);
  const latestBlogs = getSortedBlogs(data).slice(0, 2);
  const stats = getProjectStats(data);
  const resumeHighlights = data.resumeHighlights ?? [];
  const testimonials = data.testimonials ?? [];
  const hireMe = data.hireMe;
  const introImage = data.about.avatar && isPublicAssetAvailable(data.about.avatar) ? data.about.avatar : null;

  const projectCoverage = Math.min(100, Math.round((featuredProjects.length / Math.max(1, stats.totalProjects)) * 100));
  
  // Stats for infographic
  const statsData = [
    { label: "Projects", value: stats.totalProjects, icon: "🎮" },
    { label: "Featured", value: featuredProjects.length, icon: "⭐" },
    { label: "Jam Wins", value: stats.totalJams, icon: "🏆" },
    { label: "Platforms", value: 5, icon: "📱" },
  ];

  // Category data for pie chart
  const categoryData = [
    { category: "Mobile", count: data.projects?.filter(p => p.category === "mobile").length || 0, color: "#a855f7" },
    { category: "PC", count: data.projects?.filter(p => p.category === "pc").length || 0, color: "#7c3aed" },
    { category: "Jams", count: data.projects?.filter(p => p.category === "gamejam").length || 0, color: "#6d28d9" },
  ].filter(c => c.count > 0);

  // Tech stack from projects
  const technologies = new Set<string>();
  data.projects?.forEach((p) => {
    p.tools?.forEach((tool) => technologies.add(tool));
  });
  const techArray = Array.from(technologies).slice(0, 20);

  return (
    <div>
      <PageIntro
        label="Game Studio Hub"
        title={`${data.meta?.title ?? data.title} Portfolio`}
        summary={data.about.bio}
        asideClassName="simple-intro-aside-image"
        aside={
          <div className="simple-intro-image-slot">
            {introImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={introImage} alt={`${data.name} portrait`} className="simple-intro-image" />
            ) : (
              <div className="simple-intro-image-empty" aria-hidden="true" />
            )}
          </div>
        }
      />

      {/* Key Achievements & Recognition */}
      {data.achievements && data.achievements.length > 0 && (
        <section className="simple-section">
          <Reveal>
            <div className="simple-section-head">
              <h2 className="simple-section-title">Key Achievements & Milestones</h2>
            </div>
          </Reveal>

          <div className="simple-grid simple-grid-cols-2">
            {data.achievements.map((achievement, index) => (
              <AchievementCard
                key={achievement.id ?? achievement.title}
                achievement={achievement}
                variant="game"
                revealDelay={index * 0.08}
              />
            ))}
          </div>
        </section>
      )}

      {/* Featured Games */}
      <section className="simple-section">
        <Reveal>
          <div className="simple-section-head">
            <h2 className="simple-section-title">Featured Games</h2>
            <RetroLinkButton href="/world/game/simple/projects">Browse Full Archive</RetroLinkButton>
          </div>
        </Reveal>

        <div className="simple-grid simple-grid-cols-3">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.id ?? project.name}
              project={project}
              hrefBase="/world/game/simple/projects"
              hasCover={isPublicAssetAvailable(project.cover)}
              revealDelay={index * 0.06}
            />
          ))}
        </div>
      </section>

      {/* Technology Stack with Icons */}
      {techArray.length > 0 && (
        <section className="simple-section">
          <Reveal>
            <h2 className="simple-section-title">Technology Stack</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Card {...RETRO_CARD_PROPS} className="simple-retro-card">
              <TechStackGrid technologies={techArray} color={RETRO_THEME.border} />
            </Card>
          </Reveal>
        </section>
      )}

      {/* Skills Radar */}
      {data.skills && data.skills.length > 0 && (
        <section className="simple-section">
          <Reveal>
            <h2 className="simple-section-title">Core Skills</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Card {...RETRO_CARD_PROPS} className="simple-retro-card">
              <SkillRadar skills={data.skills} color={RETRO_THEME.border} />
            </Card>
          </Reveal>
        </section>
      )}

      {/* Category Distribution */}
      {categoryData.length > 0 && (
        <section className="simple-section">
          <Reveal>
            <h2 className="simple-section-title">Project Distribution</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Card {...RETRO_CARD_PROPS} className="simple-retro-card">
              <ProjectCategoryPie data={categoryData} />
            </Card>
          </Reveal>
        </section>
      )}

      {hireMe ? (
        <section className="simple-section">
          <Reveal>
            <h2 className="simple-section-title">{hireMe.heading}</h2>
          </Reveal>

          <div className="simple-two-col">
            <Reveal>
              <Card {...RETRO_CARD_PROPS} className="simple-retro-card">
                <div className="simple-card-content">
                  <p className="simple-kicker">Availability</p>
                  <p className="simple-card-text">{hireMe.availability}</p>
                  {hireMe.mode ? <p className="simple-card-text">{hireMe.mode}</p> : null}
                  <div className="simple-button-row">
                    <RetroLinkButton href="/world/game/simple/contact" variant="primary">
                      Start a Conversation
                    </RetroLinkButton>
                  </div>
                </div>
              </Card>
            </Reveal>

            <div className="simple-grid simple-grid-cols-2">
              {hireMe.services.slice(0, 4).map((service, index) => (
                <Reveal key={service.title} delay={index * 0.05}>
                  <Card {...RETRO_CARD_PROPS} className="simple-retro-card simple-hire-card">
                    <div className="simple-card-content">
                      <p className="simple-kicker">{service.title}</p>
                      <p className="simple-card-text">{service.details}</p>
                    </div>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {testimonials.length ? (
        <section className="simple-section simple-testimonial-showcase">
          <Reveal>
            <div className="simple-section-head">
              <h2 className="simple-section-title">Collaborator Recommendations</h2>
              <RetroLinkButton href="/world/game/simple/about">View All</RetroLinkButton>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <TestimonialCarousel testimonials={testimonials} />
          </Reveal>
        </section>
      ) : null}

      <section className="simple-section">
        <Reveal>
          <div className="simple-section-head">
            <h2 className="simple-section-title">Latest Dev Logs</h2>
            <RetroLinkButton href="/world/game/simple/blog">Read Blog</RetroLinkButton>
          </div>
        </Reveal>

        <div className="simple-grid simple-grid-cols-2">
          {latestBlogs.map((blog, index) => (
            <BlogCard key={blog.slug ?? blog.title} blog={blog} revealDelay={index * 0.08} worldPath="/world/game/simple" />
          ))}
        </div>
      </section>
    </div>
  );
}
