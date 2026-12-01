import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PortfolioTerminal } from "@/components/cool-mode/terminal";
import { projectSources, projectsFor, tracks } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Software Cool Mode",
  description: "Explore Saurabh Yadav’s software projects, experience, and resume through a terminal.",
  alternates: { canonical: "/software/cool" },
};

export default function SoftwareCoolPage() {
  const { name, about, skills } = projectSources.software;
  const info = tracks.software;
  const projects = projectsFor("software").map((project) => ({
    id: project.slug, name: project.name, href: project.href, description: project.details?.summary ?? project.description,
    engine: project.engine, role: project.details?.role ?? project.role, featured: info.featured.includes(project.slug),
  }));

  return (
    <div className="container page-content cool-page">
      <Link className="breadcrumb" href="/software"><ArrowLeft size={17} aria-hidden="true" /> All software projects</Link>
      <div className="page-intro"><h1>Software Cool Mode</h1><p>Browse projects from the portfolio console. Type a command or tap a shortcut.</p></div>
      <PortfolioTerminal data={{ name, bio: about.bio, location: about.location, skills, resume: info.resume, projects }} />
    </div>
  );
}
