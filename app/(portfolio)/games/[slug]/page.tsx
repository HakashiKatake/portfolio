import { CasePage, projectMetadata } from "@/components/portfolio/pages";
import { projectsFor } from "@/lib/portfolio";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projectsFor("games").map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  return projectMetadata("games", (await params).slug);
}

export default async function GameProject({ params }: Props) {
  return <CasePage track="games" slug={(await params).slug} />;
}
