"use client";

import type { PortfolioData } from "@/components/types";
import WebNav from "@/components/web-world/WebNav";
import WebLinkButton from "@/components/web-world/WebLinkButton";
import { Bubble } from "pixel-retroui";
import { WEB_THEME } from "@/components/web-world/theme";

interface WebShellProps {
  data: PortfolioData;
  children: React.ReactNode;
}

export default function WebShell({ data, children }: WebShellProps) {
  const name = data.meta?.name ?? data.name;
  const title = data.meta?.title ?? data.title;
  const resumes = data.resumes ?? [{ label: "Resume", url: data.meta?.resumeUrl ?? "/resume.pdf" }];

  return (
    <div className="web-world-shell">
      <div className="web-world-starfield" aria-hidden="true" />
      <div className="web-world-retro-pattern" aria-hidden="true" />

      <header className="web-world-header">
        <div className="web-world-header-inner">
          <div>
            <p className="web-world-wordmark">{name}</p>
            <p className="web-world-wordmark-subtitle">{title}</p>
          </div>
          <WebNav />
        </div>
      </header>

      <main className="web-world-main">{children}</main>

      <footer className="web-world-footer">
        <div className="web-world-footer-inner">
          <Bubble
            direction="left"
            bg={WEB_THEME.bubbleBg}
            textColor={WEB_THEME.text}
            borderColor={WEB_THEME.border}
            className="web-world-footer-bubble"
          >
            {data.about.location} • {new Date().getFullYear()}
          </Bubble>

          <div className="simple-footer-actions">
            <p>{name}</p>
            {resumes.map((resume, index) => (
              <WebLinkButton key={`${resume.url}-${index}`} href={resume.url} variant={index === 0 ? "primary" : "secondary"} newTab>
                {resume.label}
              </WebLinkButton>
            ))}
            <WebLinkButton href="/world/web/cool" variant="secondary">
              💻 Cool Mode
            </WebLinkButton>
          </div>
        </div>
      </footer>
    </div>
  );
}
