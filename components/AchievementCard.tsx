"use client";

import { useState } from "react";
import type { Achievement } from "@/components/types";
import Reveal from "@/components/simple-site/Reveal";
import { Card } from "pixel-retroui";
import { RETRO_CARD_PROPS, RETRO_THEME } from "@/components/simple-site/theme";
import { WEB_CARD_PROPS, WEB_THEME } from "@/components/web-world/theme";
import RetroLinkButton from "@/components/simple-site/RetroLinkButton";
import WebLinkButton from "@/components/web-world/WebLinkButton";

interface AchievementCardProps {
  achievement: Achievement;
  variant?: "game" | "web";
  revealDelay?: number;
}

export default function AchievementCard({
  achievement,
  variant = "game",
  revealDelay = 0,
}: AchievementCardProps) {
  const isGame = variant === "game";
  const cardProps = isGame ? RETRO_CARD_PROPS : WEB_CARD_PROPS;
  const theme = isGame ? RETRO_THEME : WEB_THEME;
  const LinkButton = isGame ? RetroLinkButton : WebLinkButton;
  const basePrefix = isGame ? "simple" : "web-world";

  const images = achievement.images ?? [];
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  const activeImage = images[selectedImageIdx];

  return (
    <Reveal delay={revealDelay}>
      <Card
        {...cardProps}
        className={`${basePrefix}-retro-card ${basePrefix}-achievement-card flex flex-col h-full overflow-hidden`}
      >
        {/* Media Frame if images exist */}
        {images.length > 0 && (
          <div className="relative w-full overflow-hidden border-b-2" style={{ borderColor: theme.border }}>
            <div className="relative aspect-[16/10] bg-black/40 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeImage}
                alt={achievement.title}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
              {/* Image selector pills if multiple */}
              {images.length > 1 && (
                <div className="absolute bottom-2 right-2 flex gap-1.5 bg-black/70 p-1 rounded backdrop-blur-xs">
                  {images.map((img, idx) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setSelectedImageIdx(idx)}
                      className={`w-6 h-6 text-xs font-bold rounded flex items-center justify-center transition-all cursor-pointer ${
                        selectedImageIdx === idx
                          ? "bg-white text-black scale-110 shadow-sm"
                          : "bg-white/30 text-white hover:bg-white/60"
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        <div className={`${basePrefix}-card-content flex flex-col flex-1 gap-4 p-5`}>
          {/* Header metadata row */}
          <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
            <span className={`${basePrefix}-kicker font-mono uppercase tracking-wider font-semibold`}>
              {achievement.category ?? "Achievement"}
            </span>
            {achievement.year && (
              <span
                className="text-[11px] font-mono px-2 py-0.5 rounded border"
                style={{
                  color: theme.muted,
                  borderColor: `${theme.border}60`,
                  backgroundColor: `${theme.surface}60`,
                }}
              >
                {achievement.year}
              </span>
            )}
          </div>

          {/* Badge Pill if present */}
          {achievement.badge && (
            <div
              className="text-xs font-mono px-2.5 py-1 rounded border leading-tight font-medium"
              style={{
                color: theme.text,
                borderColor: theme.border,
                backgroundColor: `${theme.surface}90`,
              }}
            >
              {achievement.badge}
            </div>
          )}

          {/* Title */}
          <h3 className={`${basePrefix}-card-title text-xl font-bold leading-snug`}>
            {achievement.title}
          </h3>

          {/* Summary / Story */}
          <div className="flex flex-col gap-2">
            <p className={`${basePrefix}-card-text text-sm leading-relaxed`}>
              {achievement.summary}
            </p>

            {achievement.story && achievement.story !== achievement.summary && (
              <>
                {isExpanded && (
                  <div
                    className="mt-2 p-3 rounded text-xs leading-relaxed space-y-2 border"
                    style={{
                      backgroundColor: `${theme.surface}50`,
                      borderColor: `${theme.border}40`,
                      color: theme.text,
                    }}
                  >
                    {achievement.story.split("\n\n").map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="self-start text-xs font-semibold cursor-pointer underline underline-offset-4 transition-opacity hover:opacity-80 mt-1"
                  style={{ color: theme.muted }}
                >
                  {isExpanded ? "Show Less ↑" : "Read Full Story ↓"}
                </button>
              </>
            )}
          </div>

          {/* Key Highlights */}
          {achievement.highlights && achievement.highlights.length > 0 && (
            <div className="flex flex-col gap-1.5 mt-1 pt-3 border-t border-dashed" style={{ borderColor: `${theme.border}40` }}>
              <span className="text-[11px] font-mono uppercase tracking-wider opacity-70" style={{ color: theme.muted }}>
                Highlights
              </span>
              <ul className="flex flex-col gap-1 text-xs">
                {achievement.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2" style={{ color: theme.text }}>
                    <span className="text-sm leading-none" style={{ color: theme.border }}>▸</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Action Links */}
          {achievement.links && Object.keys(achievement.links).length > 0 && (
            <div className="flex flex-wrap gap-2 mt-auto pt-3 border-t" style={{ borderColor: `${theme.border}30` }}>
              {achievement.links.linkedin && (
                <LinkButton href={achievement.links.linkedin} variant="primary" newTab>
                  LinkedIn Post ↗
                </LinkButton>
              )}
              {achievement.links.playstore && (
                <LinkButton href={achievement.links.playstore} variant="secondary" newTab>
                  Google Play ↗
                </LinkButton>
              )}
              {achievement.links.live && (
                <LinkButton href={achievement.links.live} variant="secondary" newTab>
                  Live App ↗
                </LinkButton>
              )}
              {achievement.links.github && (
                <LinkButton href={achievement.links.github} variant="secondary" newTab>
                  GitHub ↗
                </LinkButton>
              )}
            </div>
          )}
        </div>
      </Card>
    </Reveal>
  );
}
