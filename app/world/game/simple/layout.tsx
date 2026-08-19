import type { Metadata } from "next";
import "@/app/simple/simple.css";
import { getGameData } from "@/data/loader";
import SimpleShell from "@/components/simple-site/SimpleShell";

export const metadata: Metadata = {
  title: "Saurabh | Game Developer Portfolio",
  description: "Game developer portfolio featuring Unity projects, games, dev logs, and resume-driven experience.",
};

export default async function GameSimpleLayout({ children }: { children: React.ReactNode }) {
  const data = getGameData();

  return (
    <div className="simple-site">
      <SimpleShell data={data} worldPath="/world/game/simple">{children}</SimpleShell>
    </div>
  );
}
