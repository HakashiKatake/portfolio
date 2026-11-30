"use client";

import { Fragment, useState, type ReactNode } from "react";

type ArchiveEntry = { slug: string; searchText: string; category: string; row: ReactNode };

export function ProjectArchive({ entries }: { entries: ArchiveEntry[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const categories = [...new Set(entries.map((entry) => entry.category))].sort();
  const words = query.trim().toLocaleLowerCase().split(/\s+/);
  const matches = entries.filter((entry) =>
    (!category || entry.category === category) && words.every((word) => entry.searchText.includes(word)));

  return (
    <>
      <div className="archive-controls">
        <label>Search projects
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Title, skill, engine, or role" />
        </label>
        <label>Project type
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">All types</option>
            {categories.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <p aria-live="polite" className="archive-result">{matches.length} {matches.length === 1 ? "project" : "projects"}</p>
      </div>
      <ul className="project-list">{matches.map(({ slug, row }) => <Fragment key={slug}>{row}</Fragment>)}</ul>
      {!matches.length ? <p className="archive-empty">No matching projects. Try a different search or project type.</p> : null}
    </>
  );
}
