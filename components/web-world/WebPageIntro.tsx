import type { ReactNode } from "react";
import { Card } from "pixel-retroui";
import { WEB_CARD_PROPS } from "@/components/web-world/theme";
import Reveal from "@/components/simple-site/Reveal";

interface WebPageIntroProps {
  label: string;
  title: string;
  summary: string;
  aside?: ReactNode;
  asideClassName?: string;
}

export default function WebPageIntro({ label, title, summary, aside, asideClassName }: WebPageIntroProps) {
  return (
    <section className="web-world-intro">
      <Reveal>
        <Card {...WEB_CARD_PROPS} className="web-world-retro-card web-world-intro-card">
          <div className="web-world-card-content">
            <p className="web-world-eyebrow">{label}</p>
            <div className="web-world-intro-divider" aria-hidden="true" />
            <h1 className="web-world-title">{title}</h1>
            <p className="web-world-summary">{summary}</p>
          </div>
        </Card>
      </Reveal>

      {aside ? (
        <Reveal delay={0.12}>
          <Card {...WEB_CARD_PROPS} className={`web-world-retro-card ${asideClassName ?? ""}`}>
            {aside}
          </Card>
        </Reveal>
      ) : null}
    </section>
  );
}
