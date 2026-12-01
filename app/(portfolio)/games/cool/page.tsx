import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PortfolioGame } from "@/components/cool-mode/game";
import { getGameData } from "@/data/loader";
import { featuredFor, projectsFor } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Games Cool Mode",
  description: "Explore Saurabh Yadav’s game development portfolio as a pixel-art platformer.",
  alternates: { canonical: "/games/cool" },
};

export default function GamesCoolPage() {
  const game = getGameData();
  const highlights = featuredFor("games");
  const ordered = [...highlights, ...projectsFor("games").filter(({ slug }) => !highlights.some((item) => item.slug === slug))];
  return (
    <div className="container page-content cool-page">
      <Link className="breadcrumb" href="/games"><ArrowLeft size={17} aria-hidden="true" /> All games</Link>
      <div className="page-intro"><h1>Games Cool Mode</h1><p>Explore the original pixel-art world. Walk up to characters, crystals, and project chests to interact.</p></div>
      <PortfolioGame data={{ ...game, projects: ordered.map((project) => ({
        id: project.slug, name: project.name, description: project.details?.summary ?? project.description, engine: project.engine,
        category: project.category, demo: "", github: "",
      })) }} />
    </div>
  );
}
