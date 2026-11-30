import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { EventGrid } from "@/components/portfolio/activity";
import { ExperienceList, ProjectFeature } from "@/components/portfolio/work";
import { activities, experience, featuredFor, writing } from "@/lib/portfolio";

export default function Home() {
  const [fasteroid] = featuredFor("games");
  const [nebula] = featuredFor("software");
  const highlightedEvents = ["summerhacks-2026-aura", "godot-peer-mentoring", "mumbai-tech-week-2025"]
    .flatMap((slug) => activities.filter((event) => event.slug === slug));

  return (
    <>
      <div className="home-hero">
        <section className="container home-intro" aria-labelledby="home-title">
          <div className="home-intro-identity">
            <h1 id="home-title">Saurabh<br />Yadav<span>.</span></h1>
            <div className="home-intro-copy">
              <p>I build <strong>Unity games</strong> and <strong>real-time software.</strong></p>
              <span className="location"><MapPin size={16} aria-hidden="true" /> Mumbai, India</span>
              <div className="home-actions">
                <Link className="button button-dark home-action" href="#work">View work <ArrowDown size={18} aria-hidden="true" /></Link>
                <Link className="inline-link" href="/events">Events &amp; hackathons <ArrowUpRight size={17} aria-hidden="true" /></Link>
              </div>
            </div>
          </div>
          <figure className="home-portrait">
            <div className="home-portrait-frame">
              <Image src="/achievement/unityxgoogle2.jpeg" alt="Saurabh holding his certificate at the Fasteroid exhibition stand" fill sizes="(max-width: 720px) 94vw, 39vw" preload />
            </div>
            <figcaption><Link href="/events/unity-google-play-program">Fasteroid at the Google Play × Unity showcase <ArrowUpRight size={16} aria-hidden="true" /></Link></figcaption>
          </figure>
        </section>
      </div>
      <div className="container home-content">
        <section className="home-work" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <h2 id="work-title">Selected work</h2>
            <div className="section-links">
              <Link href="/games">Games <ArrowUpRight size={16} aria-hidden="true" /></Link>
              <Link href="/software">Software <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="feature-grid">
            <ProjectFeature project={fasteroid} lead />
            <ProjectFeature project={nebula} />
          </div>
        </section>
        <section className="home-section" aria-labelledby="home-events-title">
          <div className="section-heading">
            <h2 id="home-events-title">Events &amp; hackathons</h2>
            <Link className="inline-link" href="/events">See all events <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <EventGrid events={highlightedEvents} feature />
        </section>
        <section className="home-section" aria-labelledby="experience-title">
          <div className="section-heading">
            <h2 id="experience-title">Experience</h2>
            <Link className="inline-link" href="/about">About me <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <ExperienceList items={experience.filter(({ id }) => ["stopwatch-games", "relicwave", "surveynex", "vyorius"].includes(id))} />
        </section>
        <section className="home-section writing-section" aria-labelledby="writing-title">
          <div className="section-heading">
            <h2 id="writing-title">Writing</h2>
            <Link className="inline-link" href="/writing">All writing <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <ul className="writing-list">
            {writing.map((article) => <li key={article.slug}><Link href={`/writing/${article.slug}`}>{article.title}<ArrowUpRight aria-hidden="true" size={20} /></Link></li>)}
          </ul>
        </section>
      </div>
    </>
  );
}
