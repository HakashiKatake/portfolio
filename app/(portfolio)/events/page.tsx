import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { EventGrid, GameJamList } from "@/components/portfolio/activity";
import { activities } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Events & Hackathons",
  description: "Hackathon wins, showcases, community workshops, launches and game jams by Saurabh Yadav.",
  alternates: { canonical: "/events" },
};

export default function EventsPage() {
  return (
    <div className="container page-content events-page">
      <div className="page-intro">
        <h1>Events &amp; hackathons</h1>
        <p>What I’ve built, presented, and taught at game jams, hackathons, showcases, and workshops.</p>
        <nav className="event-jumps" aria-label="Event sections">
          <Link className="inline-link" href="#hackathons">Hackathons &amp; showcases <ArrowDown size={16} aria-hidden="true" /></Link>
          <Link className="inline-link" href="#community">Games &amp; community <ArrowDown size={16} aria-hidden="true" /></Link>
          <Link className="inline-link" href="#game-jams">Game jam log <ArrowDown size={16} aria-hidden="true" /></Link>
        </nav>
      </div>
      <section className="page-section" id="hackathons" aria-labelledby="hackathons-title">
        <div className="section-heading"><h2 id="hackathons-title">Hackathons &amp; showcases</h2></div>
        <EventGrid events={activities.filter(({ track }) => track === "software")} />
      </section>
      <section className="page-section" id="community" aria-labelledby="community-title">
        <div className="section-heading"><h2 id="community-title">Games &amp; community</h2></div>
        <EventGrid events={activities.filter(({ track }) => track === "games")} />
      </section>
      <GameJamList />
    </div>
  );
}
