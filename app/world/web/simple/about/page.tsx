import { Card } from "pixel-retroui";
import WebPageIntro from "@/components/web-world/WebPageIntro";
import Reveal from "@/components/simple-site/Reveal";
import { getWebData } from "@/data/loader";
import { WEB_CARD_PROPS } from "@/components/web-world/theme";

export default function WebAboutPage() {
  const data = getWebData();
  const skills = data.skills ?? [];

  return (
    <div>
      <WebPageIntro
        label="About"
        title="Full-Stack Developer & Systems Engineer"
        summary="I build production systems that scale — from user-facing applications to distributed backend infrastructure. My work spans full-stack products, real-time systems, AI integration, and low-level systems programming."
      />

      <section className="web-world-section">
        <Reveal>
          <h2 className="web-world-section-title">Technical Skills</h2>
        </Reveal>

        <div className="web-world-grid web-world-grid-cols-2">
          {skills.map((skill, index) => (
            <Reveal key={skill.name} delay={index * 0.05}>
              <Card {...WEB_CARD_PROPS} className="web-world-retro-card">
                <div className="web-world-card-content">
                  <p className="web-world-kicker">{skill.level}</p>
                  <h3 className="web-world-card-title">{skill.name}</h3>
                  <p className="web-world-card-text">{skill.description}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="web-world-section">
        <Reveal>
          <h2 className="web-world-section-title">What I Do</h2>
        </Reveal>

        <div className="web-world-grid web-world-grid-cols-2">
          <Reveal>
            <Card {...WEB_CARD_PROPS} className="web-world-retro-card">
              <div className="web-world-card-content">
                <p className="web-world-kicker">Backend Systems</p>
                <p className="web-world-card-text">
                  Distributed systems, real-time WebSocket infrastructure, horizontal scaling, Redis coordination, 
                  and production observability with Prometheus and structured logging.
                </p>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.05}>
            <Card {...WEB_CARD_PROPS} className="web-world-retro-card">
              <div className="web-world-card-content">
                <p className="web-world-kicker">Full-Stack Products</p>
                <p className="web-world-card-text">
                  Next.js and React applications with complex state management, API orchestration, 
                  background job processing, and production deployment pipelines.
                </p>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.1}>
            <Card {...WEB_CARD_PROPS} className="web-world-retro-card">
              <div className="web-world-card-content">
                <p className="web-world-kicker">AI Engineering</p>
                <p className="web-world-card-text">
                  LLM integration, agent architectures, evaluation frameworks, voice AI pipelines, 
                  and production-grade AI applications with safety constraints.
                </p>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.15}>
            <Card {...WEB_CARD_PROPS} className="web-world-retro-card">
              <div className="web-world-card-content">
                <p className="web-world-kicker">Systems Programming</p>
                <p className="web-world-card-text">
                  Go and C++ for low-level systems, database internals, emulation, concurrency patterns, 
                  and understanding hardware architecture from first principles.
                </p>
              </div>
            </Card>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
