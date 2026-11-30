import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { AccordionGallery } from "@/components/portfolio/accordion-gallery";
import { activityPhotos, EventGrid } from "@/components/portfolio/activity";
import { ArchitectureDiagram, ExperienceList } from "@/components/portfolio/work";
import { activities, experience, featuredFor, projectCover, writing } from "@/lib/portfolio";

export default function Home() {
  const games = featuredFor("games");
  const [fasteroid] = games;
  const [nebula] = featuredFor("software");
  const selectedWork = [...games.filter(({ slug }) => ["fasteroid", "color-sort", "knight-spade"].includes(slug)), nebula].map((project) => {
    const cover = projectCover(project);
    return {
      href: project.href,
      title: project.name,
      caption: project.details?.role ?? project.role ?? project.engine,
      media: project.slug === "nebula-realtime" ? <ArchitectureDiagram /> : cover ? <Image src={cover.src} alt="" fill sizes="(max-width: 460px) 94vw, (max-width: 900px) 46vw, 35vw" /> : null,
    };
  });
  const highlightedEvents = ["unity-google-play-program", "summerhacks-2026-aura", "godot-peer-mentoring", "mumbai-tech-week-2025"]
    .flatMap((slug) => activities.filter((event) => event.slug === slug));

  const showcase = highlightedEvents.find(({ slug }) => slug === "unity-google-play-program");
  const showcasePhoto = showcase ? activityPhotos(showcase)[1] : undefined;
  return (
    <>
      <div className="home-hero">
        <section className="container home-intro" aria-labelledby="home-title">
          <div className="home-intro-identity">
            <h1 id="home-title">Saurabh<br /> Yadav<span>.</span></h1>
            <div className="home-intro-copy">
              <p className="home-role"><strong>Game Developer</strong><span aria-hidden="true"> / </span><strong>Software Engineer</strong></p>
              <p className="hero-description">I build gameplay systems in Unity and software for multiplayer games and developers.</p>
              <span className="location"><MapPin size={16} aria-hidden="true" /> Mumbai, India</span>
              <div className="home-actions">
                <Link className="button button-dark home-action" href="#work">View work <ArrowDown size={18} aria-hidden="true" /></Link>
                <Link className="inline-link hero-resume" href="/resume">Resume <ArrowUpRight size={17} aria-hidden="true" /></Link>
              </div>
            </div>
          </div>
          <div className="hero-artwork">
            <svg className="hero-route" viewBox="0 0 660 500" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path className="hero-route-orbit" d="M-12 366C125 388 173 58 400 40C562 27 656 117 646 212C633 327 429 368 319 403C181 445 295 505 574 468" />
              <path className="hero-route-return" d="M44 476C145 473 201 320 335 282C486 239 641 306 682 102" />
              <circle cx="208" cy="137" r="7" /><circle cx="570" cy="469" r="5" /><circle cx="640" cy="171" r="6" />
            </svg>
            <Link className="hero-story hero-story--game" href={fasteroid.href}>
              <div className="hero-story-image">
                <Image src="/portfolio/media/fasteroid-gameplay.webp" alt="" fill sizes="(max-width: 720px) 55vw, 33vw" preload />
              </div>
              <span className="hero-story-caption"><span><strong>Fasteroid</strong><span>Gameplay and release</span></span><ArrowUpRight size={20} aria-hidden="true" /></span>
            </Link>
            <Link className="hero-story hero-story--software" href="/software/docorbit">
              <div className="hero-story-image">
                <Image src="/portfolio/media/projects/docorbit-portfolio-1.webp" alt="" fill sizes="(max-width: 720px) 48vw, 26vw" />
              </div>
              <span className="hero-story-caption"><span><strong>DocOrbit</strong><span>Developer tools</span></span><ArrowUpRight size={18} aria-hidden="true" /></span>
            </Link>
          </div>
        </section>
        <svg className="hero-edge" viewBox="0 0 1440 104" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M0 67C232 123 468 112 720 52C1000-16 1234 8 1440 46V104H0Z" />
        </svg>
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
          <AccordionGallery items={selectedWork} />
        </section>
        <section className="home-section" aria-labelledby="home-events-title">
          <div className="section-heading">
            <h2 id="home-events-title">Events &amp; hackathons</h2>
            <Link className="inline-link" href="/events">See all events <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          {showcasePhoto ? <Link href="/events/unity-google-play-program" className="home-showcase-photo">
            <Image src={showcasePhoto.src} alt={showcasePhoto.alt} width={96} height={96} />
            <span><strong>Fasteroid at the Google Play × Unity showcase</strong><span>See the exhibition and release story</span></span>
            <ArrowUpRight size={19} aria-hidden="true" />
          </Link> : null}
          <EventGrid events={highlightedEvents.filter((event) => event !== showcase || !showcasePhoto)} feature />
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
            <h2 id="writing-title">Blog</h2>
            <Link className="inline-link" href="/blog">All posts <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <ul className="writing-list">
            {writing.slice(0, 4).map((article) => <li key={article.slug}><Link href={`/blog/${article.slug}`}>{article.title}<ArrowUpRight aria-hidden="true" size={20} /></Link></li>)}
          </ul>
        </section>
      </div>
    </>
  );
}
