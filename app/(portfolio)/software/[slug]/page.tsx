import { CasePage, projectMetadata } from "@/components/portfolio/pages";
import { projectsFor } from "@/lib/portfolio";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projectsFor("software").map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  return projectMetadata("software", (await params).slug);
}

export default async function SoftwareProject({ params }: Props) {
  return <CasePage track="software" slug={(await params).slug} />;
}
