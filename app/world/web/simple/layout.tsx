import type { Metadata } from "next";
import "@/app/world/web/web-world.css";
import { getWebData } from "@/data/loader";
import WebShell from "@/components/web-world/WebShell";

export const metadata: Metadata = {
  title: "Saurabh | Full-Stack & Systems Developer",
  description: "Full-stack developer portfolio featuring distributed systems, backend engineering, AI applications, and production-grade products.",
};

export default async function WebSimpleLayout({ children }: { children: React.ReactNode }) {
  const data = getWebData();

  return (
    <div className="web-world-site">
      <WebShell data={data}>{children}</WebShell>
    </div>
  );
}
