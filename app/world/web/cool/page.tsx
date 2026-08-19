import { getWebData } from "@/data/loader";
import { WebCLIPortfolio } from "./WebCLIPortfolio";

export default function WebCoolPage() {
  const data = getWebData();
  return <WebCLIPortfolio data={data} />;
}
