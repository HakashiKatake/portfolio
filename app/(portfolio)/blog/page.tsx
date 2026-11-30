import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, BookOpen, Play } from "lucide-react";
import { entryCover, projectMediaFor, writing } from "@/lib/portfolio";

export const metadata: Metadata = { title: "Blog", alternates: { canonical: "/blog" } };

function PostArtwork({ article, lead = false }: { article: (typeof writing)[number]; lead?: boolean }) {
  const cover = entryCover(article);
  const hasVideo = projectMediaFor(article).clips.length > 0;
  return (
    <div className="post-artwork">
      {cover ? <Image src={cover.src} alt="" fill sizes={lead ? "(max-width: 720px) 90vw, 50vw" : "(max-width: 560px) 42vw, 27vw"} preload={lead} /> : <BookOpen size={38} aria-hidden="true" />}
      {hasVideo ? <span className="post-video"><Play size={14} aria-hidden="true" /> Video</span> : null}
    </div>
  );
}

export default function BlogPage() {
  const featured = writing.find(({ slug }) => slug === "infinite-dread")!;
  const otherPosts = writing.filter(({ slug }) => slug !== featured.slug);
  const engineering = otherPosts.filter(({ tags }) => tags?.includes("software engineering") || tags?.includes("performance") || tags?.includes("learning"));
  const devlogs = otherPosts.filter((article) => !engineering.includes(article));

  return (
    <div className="container page-content blog-page">
      <div className="page-intro blog-intro">
        <h1>Blog</h1>
        <p>Game design devlogs, engineering notes, and lessons from building things.</p>
        <nav className="blog-jumps" aria-label="Blog sections">
          <Link className="inline-link" href="#games-and-design">Games &amp; design</Link>
          <Link className="inline-link" href="#engineering-notes">Engineering &amp; learning</Link>
        </nav>
      </div>

      <article className="blog-lead">
        <PostArtwork article={featured} lead />
        <div className="blog-lead-copy">
          <h2><Link href={`/blog/${featured.slug}`}>{featured.title} <ArrowUpRight size={22} aria-hidden="true" /></Link></h2>
          <p>{featured.description}</p>
          <Link className="inline-link" href={`/blog/${featured.slug}#maze-generator`}>Explore the maze diagram <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </article>

      {[{ id: "games-and-design", title: "Games & design", posts: devlogs }, { id: "engineering-notes", title: "Engineering & learning", posts: engineering }].map(({ id, title, posts }) => (
        <section className="page-section blog-section" key={id} aria-labelledby={id}>
          <div className="section-heading"><h2 id={id}>{title}</h2></div>
          <div className="blog-index">
            {posts.map((article) => (
              <article className="blog-post" key={article.slug}>
                <Link href={`/blog/${article.slug}`}>
                  <PostArtwork article={article} />
                  <div className="blog-post-copy">
                    <h3>{article.title} <ArrowUpRight size={17} aria-hidden="true" /></h3>
                    <p>{article.description}</p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
