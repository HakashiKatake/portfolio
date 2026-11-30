import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { projectCover, projectMediaFor, type PortfolioProject } from "@/lib/portfolio";
import { ArchitectureDiagram } from "./work";

const projectDiagrams: Record<string, [string, string, string]> = {
  "titan-crad": ["Prototype", "Play", "Iterate"],
  "snapchat-fire-lens": ["Open mouth", "Detect pose", "Trigger effect"],
  guardrail: ["App source", "Scan findings", "Review"],
  "sre-incident-triage": ["Incident", "Triage", "Response"],
  checkpoint: ["Plan tasks", "Track work", "Review milestones"],
  "autonomous-lead-gen": ["Collect", "Qualify", "Queue"],
  khetiveti: ["Crop input", "Analyze", "Guidance"],
  "go-json-db": ["Write temp file", "Replace file", "Read collection"],
  "nes-emulator": ["ROM input", "Emulation", "Video output"],
  "chemical-equipment-visualizer": ["Upload CSV", "Inspect values", "Export report"],
  swagar: ["Choose an item", "Try it on", "Preview"],
  learnify: ["Pick a project", "Build", "Collaborate"],
  droply: ["Upload", "Organize", "Retrieve"],
  "travel-camping-app": ["Discover", "Choose a site", "Plan a trip"],
  "django-pokedex": ["Browse", "Query records", "View details"],
  "math-visualizer": ["Change inputs", "Plot", "Compare"],
  "nextjs-go-template": ["Next.js UI", "Go API", "MongoDB"],
  ikhtiyaar: ["NGO", "Website", "Visitors"],
  "captain-hook": ["Discord", "Bot", "Companion site"],
  "smart-bin-iot": ["IR sensor", "Servo", "Blynk alert"],
  "india-gold-trading": ["Client brief", "Business website", "Visitors"],
};

function ProjectIllustration({ nodes }: { nodes?: string[] }) {
  return (
    <div className="exhibit-illustration">
      <svg viewBox="0 0 640 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <path className="exhibit-orbit" d="M-65 195C120 199 156 78 320 102S515 189 701 36M-20 46C140 138 236 216 432 179S620 90 682 75" />
        {nodes ? (
          <path className="exhibit-connector" d="M119 128c84 0 116-37 201-37s117 37 201 37" />
        ) : (
          <g className="exhibit-abstract">
            <rect x="246" y="53" width="148" height="148" rx="24" transform="rotate(-15 320 127)" />
            <path d="M262 134h116m-83-35h50m-50 70h50" />
          </g>
        )}
      </svg>
      {nodes ? <ol aria-label="Illustrated project flow">{nodes.map((node) => <li key={node}>{node}</li>)}</ol> : null}
    </div>
  );
}

export function ProjectExhibit({ project, context, lead = false, preload = false }: { project: PortfolioProject; context: string; lead?: boolean; preload?: boolean }) {
  const cover = projectCover(project);
  const hasVideo = projectMediaFor(project).clips.length > 0;
  const role = project.details?.role ?? project.role;
  const status = project.details?.status ?? project.status;
  const summary = project.details?.summary ?? project.description;

  return (
    <article className="project-exhibit">
      <div className={project.slug === "knight-spade" ? "exhibit-art exhibit-art--knight-spade" : "exhibit-art"}>
        {project.slug === "nebula-realtime" ? <ArchitectureDiagram /> : cover ? (
          <Image src={cover.src} alt="" fill sizes={lead ? "(max-width: 690px) 90vw, 53vw" : "(max-width: 520px) 90vw, (max-width: 920px) 47vw, 31vw"} preload={preload} />
        ) : <ProjectIllustration nodes={projectDiagrams[project.slug]} />}
        {hasVideo ? <span className="exhibit-video"><Play size={13} aria-hidden="true" /> Video</span> : null}
      </div>
      <div className="exhibit-caption">
        <div className="exhibit-context">{context}{project.year ? <span>{project.year}</span> : null}</div>
        <h3><Link href={project.href} className="exhibit-link">{project.name} <ArrowUpRight size={21} aria-hidden="true" /></Link></h3>
        {role ? <p className="exhibit-role">{role}</p> : null}
        <p className="exhibit-summary">{summary}</p>
        <p className="exhibit-details">{status && status !== context ? <span>{status}</span> : null}<span>{project.engine}</span></p>
      </div>
    </article>
  );
}
