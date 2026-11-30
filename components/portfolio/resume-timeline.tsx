"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { TrackMark } from "./career-visuals";
import { ArrowUpRight } from "lucide-react";

export type TimelineFocus = "Games" | "Software";
export type TimelineEntry = {
  id: string;
  focus: TimelineFocus;
  period: string;
  title: string;
  context: string;
  description: string;
  links: { label: string; href: string }[];
  photo?: { src: string; alt: string };
};

const filters = ["All work", "Games", "Software"] as const;

export function ResumeTimeline({ entries }: { entries: TimelineEntry[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All work");
  const visible = filter === "All work" ? entries : entries.filter((entry) => entry.focus === filter);

  return (
    <section className="resume-timeline" aria-labelledby="resume-timeline-heading">
      <div className="resume-timeline-intro">
        <div><h2 id="resume-timeline-heading">Work timeline</h2><p>Follow the roles, releases, and events behind my work.</p></div>
        <div className="timeline-filters" role="group" aria-label="Filter timeline by role">
          {filters.map((label) => <button key={label} type="button" aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>)}
        </div>
      </div>
      <p className="sr-only" role="status">{visible.length} timeline entries</p>
      <ul className="timeline-entries" key={filter}>
        {visible.map(({ id, focus, period, title, context, description, links, photo }) => (
          <li key={id} className={photo ? "timeline-entry timeline-entry--photo" : "timeline-entry"}>
            <div className="timeline-date"><TrackMark track={focus === "Games" ? "games" : "software"} /><span>{period}</span><span>{focus}</span></div>
            <div className="timeline-entry-copy">
              <h3>{title}</h3><span>{context}</span><p>{description}</p>
              <div className="timeline-links">{links.map(({ label, href }) => <Link key={href} href={href}>{label}<ArrowUpRight size={15} aria-hidden="true" /></Link>)}</div>
            </div>
            {photo ? <div className="timeline-photo"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 740px) 92vw, 260px" /></div> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
