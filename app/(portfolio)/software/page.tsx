import type { Metadata } from "next";
import { TrackPage } from "@/components/portfolio/pages";

export const metadata: Metadata = {
  title: "Software",
  description: "Multiplayer infrastructure, backend systems and full-stack projects by Saurabh Yadav.",
  alternates: { canonical: "/software" },
};

export default function SoftwarePage() {
  return <TrackPage track="software" />;
}
