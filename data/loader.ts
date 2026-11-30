import type { PortfolioData } from "@/components/types";
import gameData from "./portfolio-game.json";
import webData from "./portfolio-web.json";

export function getGameData(): PortfolioData {
  return gameData as PortfolioData;
}

export function getWebData(): PortfolioData {
  return webData as unknown as PortfolioData;
}
