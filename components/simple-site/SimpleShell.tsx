import type { PortfolioData } from "@/components/types";
import SimpleNav from "@/components/simple-site/SimpleNav";
import RetroLinkButton from "@/components/simple-site/RetroLinkButton";
import { Bubble } from "pixel-retroui";
import { RETRO_THEME } from "@/components/simple-site/theme";

interface SimpleShellProps {
  data: PortfolioData;
  children: React.ReactNode;
  worldPath?: string;
}

function getCoolModeLink(worldPath: string): string {
  // Extract the world from worldPath (e.g., "/world/game/simple" -> "/world/game/cool")
  if (worldPath.includes("/world/game")) {
    return "/world/game/cool";
  }
  if (worldPath.includes("/world/web")) {
    return "/world/web/cool";
  }
  return "/cool"; // fallback
}

export default function SimpleShell({ data, children, worldPath = "/simple" }: SimpleShellProps) {
  const name = data.meta?.name ?? data.name;
  const title = data.meta?.title ?? data.title;
  const resumes = data.resumes ?? [{ label: "Resume", url: data.meta?.resumeUrl ?? "/resume.pdf" }];
  const coolModeLink = getCoolModeLink(worldPath);

  return (
    <div className="simple-shell">
      <div className="simple-starfield" aria-hidden="true" />
      <div className="simple-retro-pattern" aria-hidden="true" />

      <header className="simple-header">
        <div className="simple-header-inner">
          <div>
            <p className="simple-wordmark">{name}</p>
            <p className="simple-wordmark-subtitle">{title}</p>
          </div>
          <SimpleNav worldPath={worldPath} />
        </div>
      </header>

      <main className="simple-main">{children}</main>

      <footer className="simple-footer">
        <div className="simple-footer-inner">
          <Bubble
            direction="left"
            bg={RETRO_THEME.bubbleBg}
            textColor={RETRO_THEME.text}
            borderColor={RETRO_THEME.border}
            className="simple-footer-bubble"
          >
            {data.about.location} • {new Date().getFullYear()}
          </Bubble>

          <div className="simple-footer-actions">
            <p>{name}</p>
            {resumes.map((resume, index) => (
              <RetroLinkButton key={`${resume.url}-${index}`} href={resume.url} variant={index === 0 ? "primary" : "secondary"} newTab>
                {resume.label}
              </RetroLinkButton>
            ))}
            <RetroLinkButton href={coolModeLink} variant="secondary">
              🎮 Cool Mode
            </RetroLinkButton>
          </div>
        </div>
      </footer>
    </div>
  );
}
