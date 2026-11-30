import { readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import ReactMarkdown from "react-markdown";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MazeWalkthrough } from "@/components/portfolio/maze-walkthrough";
import { WorkingLinks } from "@/components/portfolio/work";
import { LeadMedia, ProjectMedia, remainingMedia } from "@/components/portfolio/media";
import { entryCover, projectMediaFor, writing } from "@/lib/portfolio";

type Props = { params: Promise<{ slug: string }> };

const relatedArticles: Record<string, { href: string; label: string }> = {
  "infinite-dread": { href: "/games/the-keyhole", label: "View The Keyhole project" },
  "looming-shadows-journey-begins": { href: "/writing/castle-map-and-enemy-brainstorming", label: "Read the castle map update" },
  "castle-map-and-enemy-brainstorming": { href: "/writing/looming-shadows-journey-begins", label: "Read the first Looming Shadows devlog" },
};

export function generateStaticParams() {
  return writing.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = writing.find((entry) => entry.slug === slug);
  return article ? {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/writing/${article.slug}` },
  } : {};
}

async function readArticle(slug: string) {
  try {
    return matter(await readFile(path.join(process.cwd(), "data", "blog", `${slug}.md`), "utf8")).content;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT" && slug === "game-every-language-day1") return "";
    throw error;
  }
}

export default async function WritingArticle({ params }: Props) {
  const { slug } = await params;
  const article = writing.find((entry) => entry.slug === slug);
  if (!article) notFound();

  const source = await readArticle(slug);
  const media = projectMediaFor(article);
  const cover = entryCover(article);
  const gallery = remainingMedia(media, cover);
  const related = relatedArticles[slug];
  const links = [
    ...(article.linkedin ? [{ href: article.linkedin, label: "View original post" }] : []),
    ...(article.github ? [{ href: article.github, label: "View project source" }] : []),
  ];

  return (
    <article className="container page-content detail-page">
      <Link className="breadcrumb" href="/writing"><ArrowLeft size={16} aria-hidden="true" /> Writing</Link>
      <LeadMedia clip={media.clips[0]} cover={cover} photos={media.images} />
      <header className="page-intro case-intro">
        <h1>{article.title}</h1>
        <p>{article.description}</p>
        {article.tags?.length ? <p className="case-tools">{article.tags.join(" · ")}</p> : null}
      </header>
      {slug === "infinite-dread" ? <MazeWalkthrough /> : null}
      {source ? <div className="case-copy article-copy"><ReactMarkdown skipHtml>{source}</ReactMarkdown></div> : null}
      <ProjectMedia media={{ ...gallery, source: undefined, title: gallery.images.length && !gallery.clips.length ? "Images" : gallery.title }} />
      {links.length || related ? (
        <div className="case-next">
          {related ? <Link className="inline-link" href={related.href}>{related.label} <ArrowRight size={16} aria-hidden="true" /></Link> : null}
          <WorkingLinks links={links} />
        </div>
      ) : null}
    </article>
  );
}
