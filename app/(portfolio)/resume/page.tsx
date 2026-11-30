import type { Metadata } from "next";
import { Download } from "lucide-react";
import { TrackMark } from "@/components/portfolio/career-visuals";
import { ResumeTabs } from "@/components/portfolio/resume-tabs";
import { ResumeTimeline, type TimelineEntry } from "@/components/portfolio/resume-timeline";
import { experience, projectSources, tracks } from "@/lib/portfolio";

export const metadata: Metadata = { title: "Resume", alternates: { canonical: "/resume" } };

const entries: TimelineEntry[] = [
  {
    id: "unity-showcase", focus: "Games", period: "2026", title: "Fasteroid at the Google Play × Unity showcase",
    context: "Google Play and Unity Game Developer Training Program",
    description: "Finished the developer program and exhibited the Android arcade game I helped ship through Stopwatch Games.",
    links: [{ label: "Showcase photos", href: "/events/unity-google-play-program" }, { label: "Fasteroid case study", href: "/games/fasteroid" }],
    photo: { src: "/achievement/unityxgoogle2.jpeg", alt: "Saurabh with his certificate at the Fasteroid exhibit" },
  },
  {
    id: "summerhacks", focus: "Software", period: "2026", title: "First place at SummerHacks",
    context: "Aura · Hackathon team",
    description: "Helped build a wellness app for Indian women that uses symptom check-ins to personalize daily guidance.",
    links: [{ label: "Hackathon write-up", href: "/events/summerhacks-2026-aura" }, { label: "Aura case study", href: "/software/aura" }],
    photo: { src: "/achievement/summerhacks.jpeg", alt: "The Aura team in the SummerHacks winners announcement" },
  },
  {
    id: "nebula", focus: "Software", period: "2026", title: "Built NebulaRealtime",
    context: "Independent systems project",
    description: "Built a multiplayer backend with an authoritative game server, shared matchmaking, and published local benchmarks.",
    links: [{ label: "Architecture and benchmarks", href: "/software/nebula-realtime" }],
  },
  {
    id: "fasteroid-release", focus: "Games", period: "2025", title: "Released Fasteroid on Android",
    context: "Stopwatch Games · Lead programmer and co-director",
    description: "Led gameplay programming and release integration for the tap-and-steer arcade game, now listed with 1,000+ downloads.",
    links: [{ label: "Watch gameplay", href: "/games/fasteroid#project-lead-media" }, { label: "Launch write-up", href: "/events/fasteroid-google-play-launch" }],
  },
  ...experience.map((item): TimelineEntry => ({
    id: item.id,
    focus: item.track === "games" ? "Games" : "Software",
    period: item.period,
    title: item.role,
    context: `${item.company} · ${item.type}`,
    description: item.description,
    links: [{ label: "Full role details", href: `/about#experience-${item.id}` }, ...(item.links ?? [])],
  })),
  {
    id: "joe", focus: "Games", period: "2024", title: "Built Joe the Scammer",
    context: "Indie Dev Game Jam 5 · Team lead and programmer",
    description: "Worked with the jam team on a browser game about an underwater pawn shop and the art of haggling.",
    links: [{ label: "Case study and screenshots", href: "/games/joe-the-scammer" }, { label: "Game jam log", href: "/events#game-jams" }],
  },
];

function ClassicResume() {
  return (
    <>
      <h2 className="sr-only">Classic Resume downloads</h2>
      <ul className="resume-downloads">
        {Object.values(tracks).map(({ name, title, resume, resumeLabel, summary }) => (
          <li key={name}>
            <div className="pdf-preview" aria-hidden="true">
              <svg viewBox="0 0 112 130" focusable="false"><path d="M18 2H72L96 26V112Q96 117 90 117H18Q12 117 12 111V8Q12 2 18 2ZM72 2V26H96M27 61H80M27 73H80M27 85H66M27 97H74" /></svg>
              <TrackMark track={name === "Games" ? "games" : "software"} />
            </div>
            <div><h3>{title}</h3><p>{summary}</p></div>
            <a className="button button-dark" href={resume} download aria-label={`Download PDF, ${resumeLabel}`}>Download PDF <Download size={17} aria-hidden="true" /></a>
          </li>
        ))}
      </ul>
      <section className="page-section">
        <div className="section-heading"><h2>Experience highlights</h2></div>
        <div className="profile-columns">
          {Object.entries(projectSources).map(([track, data]) => <div key={track}>
            <h3>{track === "games" ? "Games" : "Software"}</h3>
            <dl className="profile-details skill-list">
              {data.resumeHighlights?.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{label === "Launch Impact" ? "Fasteroid passed 1,000 downloads. The studio reported reaching that milestone within 24 hours." : value}</dd></div>)}
            </dl>
          </div>)}
        </div>
      </section>
      <details className="resume-archive">
        <summary>Earlier Resume editions</summary>
        <ul className="writing-list">
          <li><a href="/resumes/SaurabhYadav-UnityGameDeveloper-original.pdf">Original Unity game developer resume <Download size={17} aria-hidden="true" /></a></li>
          <li><a href="/resumes/SaurabhYadav-GameDeveloper.pdf">Original general game developer resume <Download size={17} aria-hidden="true" /></a></li>
          <li><a href="/resumes/SaurabhYadav-FullStackDeveloper-original.pdf">Original full-stack developer resume <Download size={17} aria-hidden="true" /></a></li>
        </ul>
      </details>
    </>
  );
}

export default function ResumePage() {
  return (
    <div className="container page-content resume-page">
      <div className="page-intro"><h1>Resume</h1><p>Download a role-specific PDF or explore the projects, releases, and events behind my work.</p></div>
      <ResumeTabs classic={<ClassicResume />} interactive={<ResumeTimeline entries={entries} />} />
    </div>
  );
}
