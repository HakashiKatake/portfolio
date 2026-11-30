import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { entryCover, writing } from "@/lib/portfolio";

export const metadata: Metadata = { title: "Writing", alternates: { canonical: "/writing" } };

export default function WritingPage() {
  const featured = ["infinite-dread", "castle-map-and-enemy-brainstorming"]
    .flatMap((slug) => writing.filter((article) => article.slug === slug));
  return (
    <div className="container page-content">
      <div className="page-intro"><h1>Writing</h1><p>Devlogs and notes on gameplay, game design, and software.</p></div>
      <section className="writing-features" aria-label="Featured devlogs">
        {featured.map((article) => {
          const cover = entryCover(article);
          return (
            <article key={article.slug}>
              {cover ? <div className="writing-feature-image"><Image src={cover.src} alt={cover.alt} fill sizes="(max-width: 620px) 90vw, 48vw" /></div> : null}
              <h2><Link href={`/writing/${article.slug}`}>{article.title} <ArrowUpRight size={20} aria-hidden="true" /></Link></h2>
              <p>{article.description}</p>
            </article>
          );
        })}
      </section>
      <div className="section-heading"><h2>All writing</h2></div>
      <ul className="project-list">
        {writing.map((article) => {
          const { slug, title, description } = article;
          const cover = entryCover(article);
          return (
            <li key={slug}>
              <Link className="project-row" href={`/writing/${slug}`}>
                <span className="project-row-info">
                  {cover ? <span className="project-thumbnail"><Image src={cover.src} alt="" fill sizes="104px" /></span> : null}
                  <strong>{title}</strong>
                </span>
                <span className="project-row-summary">{description}</span>
                <span className="project-row-end"><ArrowUpRight size={19} aria-hidden="true" /></span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
