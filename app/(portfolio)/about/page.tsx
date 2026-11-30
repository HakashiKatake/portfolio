import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Award, ChevronDown, GraduationCap, Quote } from "lucide-react";
import { ProfileRoute, TrackMark } from "@/components/portfolio/career-visuals";
import { EventPreview } from "@/components/portfolio/activity";
import { ExperienceList } from "@/components/portfolio/work";
import { contact, experience, projectSources } from "@/lib/portfolio";

export const metadata: Metadata = { title: "About", alternates: { canonical: "/about" } };

const game = projectSources.games;
const software = projectSources.software;

export default function AboutPage() {
  return (
    <div className="container page-content about-page">
      <div className="about-layout">
        <section className="page-intro">
          <h1>About me</h1>
          <p>{game.about.bio}</p>
          <p>{software.about.bio}</p>
          <div className="evidence-links">
            <Link className="button button-dark" href="/resume">View resumes <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <a className="button button-outline" href={`mailto:${contact.email}`}>Email me <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </section>
        <div className="about-visual">
          <div className="about-portrait"><Image src={game.about.avatar ?? "/assets/me.png"} alt="Saurabh Yadav" fill sizes="(max-width: 720px) 92vw, 35vw" /></div>
          <ProfileRoute />
          <div className="about-track-links">
            <Link href="/games"><TrackMark track="games" /> Games <ArrowUpRight size={15} aria-hidden="true" /></Link>
            <Link href="/software"><TrackMark track="software" /> Software <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
      <div className="about-jumps">
        <Link href="#career">Career</Link><Link href="#skills">Skills</Link><Link href="#recommendations">Recommendations</Link><Link href="#collaborate">Work with me</Link><Link href="/events">Events</Link>
      </div>
      <section className="page-section" id="career">
        <div className="section-heading"><h2>Professional experience</h2></div>
        <ExperienceList items={experience} detailed />
      </section>
      <section className="page-section">
        <details className="career-disclosure career-history">
          <summary>Earlier roles and milestones <ChevronDown size={17} aria-hidden="true" /></summary>
          <div className="profile-columns experience-detail">
            {Object.entries(projectSources).map(([track, data]) => (
              <div key={track}>
                <h3>{track === "games" ? "Games" : "Software"}</h3>
                <ul className="profile-details">
                  {data.careerTimeline?.map((entry) => "title" in entry ? (
                    <li key={entry.title}>
                      <h4>{entry.title}</h4><p>{entry.organization} · {entry.period}</p>
                      {entry.type || entry.location ? <p>{[entry.type, entry.location].filter(Boolean).join(" · ")}</p> : null}
                      <p>{entry.summary}</p>
                      {entry.highlights?.length ? <ul>{entry.highlights.map((detail) => <li key={detail}>{detail}</li>)}</ul> : null}
                    </li>
                  ) : (
                    <li key={entry.company}><h4>{entry.role}</h4><p>{entry.company} · {entry.year}</p><p>{entry.description}</p></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>
      </section>
      <section className="page-section" id="skills">
        <div className="section-heading"><h2>Technical skills</h2></div>
        <div className="profile-columns">
          {Object.entries(projectSources).map(([track, data]) => (
            <div className="profile-skill-group" key={track}>
              <h3 className="profile-icon-heading"><TrackMark track={track === "games" ? "games" : "software"} />{track === "games" ? "Games" : "Software"}</h3>
              <dl className="profile-details skill-list">
                {data.skills.map(({ name, level, description }) => <div key={name}><dt>{name} <span>{level}</span></dt><dd>{description}</dd></div>)}
              </dl>
            </div>
          ))}
        </div>
      </section>
      <section className="page-section">
        <div className="section-heading"><h2>Education &amp; certifications</h2></div>
        <div className="profile-columns">
          <div className="profile-credentials">
            <h3 className="profile-icon-heading"><GraduationCap size={24} aria-hidden="true" />Education</h3>
            <ul className="profile-details">{game.education?.map(({ degree, institution, expected }) => <li key={degree}><h4>{degree}</h4><p>{institution} · {expected}</p></li>)}</ul>
          </div>
          <div className="profile-credentials">
            <h3 className="profile-icon-heading"><Award size={24} aria-hidden="true" />Certifications</h3>
            <ul className="profile-details">{game.certifications?.map(({ title, issuer, status }) => <li key={title}><h4>{title}</h4><p>{[issuer, status].filter(Boolean).join(" · ")}</p></li>)}</ul>
          </div>
        </div>
      </section>
      <EventPreview track="games" title="Community & teaching" limit={3} />
      <section className="page-section" id="recommendations">
        <div className="section-heading"><h2>Recommendations</h2></div>
        <div className="recommendation-list">
          {game.testimonials?.map(({ name, role, relationship, date, quote, avatar, sourceUrl }) => (
            <figure key={name}>
              <blockquote><Quote size={25} aria-hidden="true" />{quote}</blockquote>
              <figcaption>
                {avatar ? <Image src={avatar} alt="" width={46} height={46} /> : null}
                <div><strong>{sourceUrl ? <a href={sourceUrl}>{name}</a> : name}</strong><span>{role}</span><span>{[relationship, date].filter(Boolean).join(" · ")}</span></div>
              </figcaption>
            </figure>
          ))}
        </div>
        {software.testimonials?.length ? <details className="legacy-recommendations">
          <summary>Additional recommendations from the original portfolio</summary>
          <p>These entries did not include a public recommendation link.</p>
          {software.testimonials.map(({ name, role, quote }) => <figure key={name}><blockquote>{quote}</blockquote><figcaption>{name} · {role}</figcaption></figure>)}
        </details> : null}
      </section>
      <section className="page-section" id="collaborate">
        <div className="section-heading"><h2>Work with me</h2></div>
        <div className="profile-columns">
          {Object.entries(projectSources).map(([track, data]) => data.hireMe ? (
            <div key={track} className="collaboration-details">
              <h3 className="profile-icon-heading"><TrackMark track={track === "games" ? "games" : "software"} />{track === "games" ? "Game development" : "Full-stack & backend"}</h3>
              <p>{data.hireMe.availability}</p>
              {data.hireMe.mode ? <p>{data.hireMe.mode}</p> : null}
              <dl className="profile-details skill-list">{data.hireMe.services.map(({ title, details }) => <div key={title}><dt>{title}</dt><dd>{details}</dd></div>)}</dl>
              {data.hireMe.preferredProjects?.length ? <><h4>Projects I’m interested in</h4><ul>{data.hireMe.preferredProjects.map((item) => <li key={item}>{item}</li>)}</ul></> : null}
            </div>
          ) : null)}
        </div>
      </section>
      <section className="page-section">
        <div className="section-heading"><h2>Favorite games</h2></div>
        <ul className="favorite-games">{game.favoriteGames.map((title) => <li key={title}>{title}</li>)}</ul>
      </section>
    </div>
  );
}
