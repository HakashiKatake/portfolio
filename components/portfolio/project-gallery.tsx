"use client";

import { useRef, useState, type ReactNode } from "react";
import { Search, X } from "lucide-react";

type GalleryEntry = { slug: string; searchText: string; card: ReactNode };
type Collection = { id: string; title: string; description: string; entries: GalleryEntry[] };

export function ProjectGallery({ collections }: { collections: Collection[] }) {
  const [query, setQuery] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const matching = collections.map((collection) => ({
    ...collection,
    entries: collection.entries.filter(({ searchText }) => words.every((word) => searchText.includes(word))),
  }));
  const count = matching.reduce((total, { entries }) => total + entries.length, 0);
  const searching = words.length > 0;

  return (
    <div className="project-gallery" id="archive">
      <div className="gallery-toolbar" role="search" aria-label="Find a project">
        <div className="gallery-search">
          <Search size={18} aria-hidden="true" />
          <label className="sr-only" htmlFor="project-search">Search projects</label>
          <input id="project-search" ref={search} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects" title="Search by project, engine, role, or skill" />
          {query ? <button type="button" onClick={() => { setQuery(""); search.current?.focus(); }} aria-label="Clear project search"><X size={18} aria-hidden="true" /></button> : null}
        </div>
        <p aria-live="polite" role="status">{count} {count === 1 ? "project" : "projects"}</p>
      </div>

      {matching.map(({ id, title, description, entries }) => (
        <section className={`gallery-collection gallery-collection--${id}`} key={id} id={id} aria-labelledby={`${id}-title`}>
          <div className="collection-heading">
            <svg viewBox="0 0 480 126" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false">
              <path d="M-24 123C85 113 119 36 241 46S378 112 503-13M88 133C210 92 257-4 361 9s95 77 155 89" />
              <circle cx="240" cy="46" r="5" /><circle cx="361" cy="9" r="5" />
            </svg>
            <h2 id={`${id}-title`}>{title}</h2>
            <p>{description}</p>
          </div>
          {entries.length ? (
            <ul className={`gallery-grid${searching ? " gallery-grid--filtered" : ""}`}>
              {entries.map(({ slug, card }) => <li key={slug}>{card}</li>)}
            </ul>
          ) : <p className="gallery-empty">No matching projects in this collection.</p>}
        </section>
      ))}
    </div>
  );
}
