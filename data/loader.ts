import { PortfolioData } from "@/components/types";

export function getPortfolioData(world: "game" | "web" = "game"): PortfolioData {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const data = world === "web" 
    ? require("@/data/portfolio-web.json")
    : require("@/data/portfolio-game.json");
  return data as PortfolioData;
}

export function getGameData(): PortfolioData {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const data = require("@/data/portfolio-game.json");
  return data as PortfolioData;
}

export function getWebData(): PortfolioData {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const data = require("@/data/portfolio-web.json");
  return data as PortfolioData;
}
