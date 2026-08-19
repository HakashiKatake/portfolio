import { getGameData } from "@/data/loader";
import { CoolPortfolioClient } from "@/app/cool/CoolPortfolioClient";

export default function GameCoolPage() {
  const data = getGameData();
  return <CoolPortfolioClient data={data} worldPath="/world/game" />;
}
