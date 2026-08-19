import { Card } from "pixel-retroui";
import WebPageIntro from "@/components/web-world/WebPageIntro";
import WebProjectCard from "@/components/web-world/WebProjectCard";
import Reveal from "@/components/simple-site/Reveal";
import { getWebData } from "@/data/loader";
import { isPublicAssetAvailable } from "@/lib/simple-site";
import { WEB_CARD_PROPS } from "@/components/web-world/theme";

export default function WebProjectsPage() {
  const data = getWebData();
  const projects = data.projects ?? [];

  const categories = [
    { key: "backend", label: "Backend & Systems" },
    { key: "saas", label: "SaaS Products" },
    { key: "ai", label: "AI Engineering" },
    { key: "devsecops", label: "DevSecOps" },
    { key: "mobile", label: "Mobile" },
    { key: "systems", label: "Systems Programming" },
  ];

  return (
    <div>
      <WebPageIntro
        label="Portfolio"
        title="Full-Stack & Systems Projects"
        summary="Production-grade applications spanning distributed systems, real-time infrastructure, AI engineering, and full-stack products. Each project demonstrates end-to-end ownership from architecture to deployment."
      />

      {categories.map((cat) => {
        const catProjects = projects.filter((p) => p.category === cat.key);
        if (!catProjects.length) return null;

        return (
          <section key={cat.key} className="web-world-section">
            <Reveal>
              <Card {...WEB_CARD_PROPS} className="web-world-retro-card">
                <div className="web-world-card-content">
                  <h2 className="web-world-section-title">{cat.label}</h2>
                  <p className="web-world-card-text">{catProjects.length} projects</p>
                </div>
              </Card>
            </Reveal>

            <div className="web-world-grid web-world-grid-cols-3">
              {catProjects.map((project, index) => (
                <WebProjectCard
                  key={project.id ?? project.name}
                  project={project}
                  hasCover={isPublicAssetAvailable(project.cover)}
                  revealDelay={index * 0.05}
                />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
