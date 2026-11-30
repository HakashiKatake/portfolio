import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MessageSquare } from "lucide-react";
import { TrackMark } from "@/components/portfolio/career-visuals";
import { ContactForm } from "@/components/portfolio/contact-form";
import { contact, projectSources } from "@/lib/portfolio";

export const metadata: Metadata = { title: "Contact", alternates: { canonical: "/contact" } };
export const dynamic = "force-dynamic";

export default function ContactPage() {
  return (
    <div className="container page-content">
      <div className="page-intro">
        <h1>Get in touch</h1>
        <p>For Unity gameplay, game jams, optimization, full-stack products, or real-time software.</p>
        <a className="button button-dark" href={`mailto:${contact.email}`}>Email me <ArrowUpRight aria-hidden="true" size={17} /></a>
      </div>
      <div className="profile-columns">
        <section>
          <h2 className="profile-icon-heading"><Mail size={23} aria-hidden="true" />Direct channels</h2>
          <ul className="writing-list">
            <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><a href={contact.linkedin}>LinkedIn <ArrowUpRight size={17} aria-hidden="true" /></a></li>
            <li><a href={contact.github}>GitHub <ArrowUpRight size={17} aria-hidden="true" /></a></li>
            {contact.itch ? <li><a href={contact.itch}>itch.io <ArrowUpRight size={17} aria-hidden="true" /></a></li> : null}
            {contact.website ? <li><a href={contact.website}>Stopwatch Games <ArrowUpRight size={17} aria-hidden="true" /></a></li> : null}
            <li><Link href="/resume">Resumes <ArrowUpRight size={17} aria-hidden="true" /></Link></li>
          </ul>
        </section>
        {process.env.MONGODB_URI ? <section><h2 className="profile-icon-heading"><MessageSquare size={23} aria-hidden="true" />Send a message</h2><ContactForm /></section> :
          <section><h2>Availability</h2><ul className="profile-details">
            {Object.entries(projectSources).map(([track, data]) => data.hireMe ? <li key={track}><h3 className="profile-icon-heading"><TrackMark track={track === "games" ? "games" : "software"} />{track === "games" ? "Game development" : "Software engineering"}</h3><p>{data.hireMe.availability}</p><p>{data.hireMe.mode}</p></li> : null)}
          </ul></section>}
      </div>
    </div>
  );
}
