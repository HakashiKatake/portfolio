import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { EventGrid } from "@/components/portfolio/activity";
import { RealtimeFlow } from "@/components/portfolio/project-evidence";
import { ExperienceList } from "@/components/portfolio/work";
import { activities, experience, featuredFor, writing } from "@/lib/portfolio";

export default function Home() {
  const [fasteroid] = featuredFor("games");
  const [nebula] = featuredFor("software");
  const highlightedEvents = ["unity-google-play-program", "summerhacks-2026-aura", "godot-peer-mentoring", "mumbai-tech-week-2025"]
    .flatMap((slug) => activities.filter((event) => event.slug === slug));

  return (
    <div className="container portfolio-home">
      <header className="portfolio-intro">
        <div>
          <h1>Saurabh Yadav</h1>
          <p>Gameplay programmer and software engineer.</p>
        </div>
        <span className="location"><MapPin size={16} aria-hidden="true" /> Mumbai, India</span>
      </header>

      <section className="portfolio-showcase" id="work" aria-label="Selected work">
        <article className="showcase-game">
          <Image src="/portfolio/media/fasteroid-gameplay.webp" alt="The player’s meteor flies through Cheesy Palace in Fasteroid" width={389} height={690} sizes="(max-width: 620px) 44vw, 22vw" preload />
          <div className="showcase-game-copy">
            <h2><Link href={fasteroid.href}>Fasteroid <ArrowUpRight size={22} aria-hidden="true" /></Link></h2>
            <p className="showcase-contribution">Lead programmer &amp; co-director</p>
            <p>I built tap-and-steer controls for an Android arcade game about dodging obstacles as a meteor.</p>
            <Link className="showcase-action" href={fasteroid.href + "#project-lead-media"}>Watch gameplay <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </article>
        <article className="showcase-software">
          <div>
            <h2><Link href={nebula.href}>NebulaRealtime <ArrowUpRight size={22} aria-hidden="true" /></Link></h2>
            <p className="showcase-contribution">Solo developer</p>
            <p>I built a multiplayer backend where the server decides what happens after each player input.</p>
          </div>
          <RealtimeFlow compact />
          <Link className="showcase-action" href={nebula.href + "#nebula-match"}>See the match flow <ArrowRight size={17} aria-hidden="true" /></Link>
        </article>
      </section>

      <section className="home-section home-recognition" aria-labelledby="home-events-title">
        <div className="section-heading">
          <h2 id="home-events-title">Events &amp; hackathons</h2>
          <Link className="inline-link" href="/events">See all events <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <EventGrid events={highlightedEvents} feature />
      </section>
      <section className="home-section" aria-labelledby="experience-title">
        <div className="section-heading">
          <h2 id="experience-title">Experience</h2>
          <Link className="inline-link" href="/about#career">Full career history <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <ExperienceList items={experience.filter(({ id }) => ["stopwatch-games", "relicwave", "surveynex", "vyorius"].includes(id))} />
      </section>
      <section className="home-section writing-section" aria-labelledby="writing-title">
        <div className="section-heading">
          <h2 id="writing-title">Writing</h2>
          <Link className="inline-link" href="/writing">Browse illustrated devlogs <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <ul className="writing-list">
          {writing.slice(0, 3).map((article) => <li key={article.slug}><Link href={`/writing/${article.slug}`}>{article.title}<ArrowUpRight aria-hidden="true" size={20} /></Link></li>)}
        </ul>
      </section>
    </div>
  );
}
