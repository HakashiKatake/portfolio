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
    <div className="container page-content">
      <div className="page-intro">
        <h1>Events &amp; hackathons</h1>
        <p>What I’ve built, presented, and taught at game jams, hackathons, showcases, and workshops.</p>
        <Link className="button button-outline" href="#game-jams">Jump to game jams <ArrowDown size={17} aria-hidden="true" /></Link>
      </div>
      <section className="page-section">
        <div className="section-heading"><h2>Hackathons &amp; showcases</h2></div>
        <EventGrid events={activities.filter(({ track }) => track === "software")} />
      </section>
      <section className="page-section">
        <div className="section-heading"><h2>Games &amp; community</h2></div>
        <EventGrid events={activities.filter(({ track }) => track === "games")} />
      </section>
      <GameJamList />
    </div>
  );
}
