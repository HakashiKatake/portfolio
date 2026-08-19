import { redirect } from "next/navigation";
import { getGameData } from "@/data/loader";
import { CoolPortfolioClient } from "./CoolPortfolioClient";

export default function CoolPage() {
  redirect("/world/game/cool");
}
