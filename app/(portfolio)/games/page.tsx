import type { Metadata } from "next";
import { TrackPage } from "@/components/portfolio/pages";

export const metadata: Metadata = {
  title: "Games",
  description: "Unity gameplay programming, Android releases and game jams by Saurabh Yadav.",
  alternates: { canonical: "/games" },
};

export default function GamesPage() {
  return <TrackPage track="games" />;
}
