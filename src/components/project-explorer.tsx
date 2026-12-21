"use client";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Project } from "@/lib/schema";
import { filterProjects, type SortKey } from "@/lib/filter";
import { ProjectCard } from "./project-card";
import { Empty } from "./ui";

const sel = "w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm";

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [technology, setTechnology] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");

  const categories = useMemo(() => [...new Set(projects.flatMap((p) => p.categories))].sort(), [projects]);
  const technologies = useMemo(() => [...new Set(projects.flatMap((p) => p.technologies))].sort(), [projects]);
  const hasType = projects.some((p) => p.type);
  const hasStatus = projects.some((p) => p.status);
  const results = useMemo(() => filterProjects(projects, { query, category, technology, type, status, sort }), [projects, query, category, technology, type, status, sort]);
  const active = query || category || technology || type || status;
  const reset = () => { setQuery(""); setCategory(""); setTechnology(""); setType(""); setStatus(""); };

  return (
    <div>
      <form role="search" aria-label="Filter projects" onSubmit={(e) => e.preventDefault()} className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative sm:col-span-2 lg:col-span-4">
          <label htmlFor="q" className="sr-only">Search projects</label>
          <Search size={16} aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input id="q" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects, categories or technologies" className={`${sel} pl-9`} />
        </div>
        <div>
          <label htmlFor="cat" className="mb-1 block text-xs text-muted">Category</label>
          <select id="cat" className={sel} value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All categories</option>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        {technologies.length > 0 && (
          <div>
            <label htmlFor="tech" className="mb-1 block text-xs text-muted">Technology</label>
            <select id="tech" className={sel} value={technology} onChange={(e) => setTechnology(e.target.value)}>
              <option value="">All technologies</option>
              {technologies.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
        )}
        {hasType && (
          <div>
            <label htmlFor="type" className="mb-1 block text-xs text-muted">Type</label>
            <select id="type" className={sel} value={type} onChange={(e) => setType(e.target.value)}>
              <option value="">All types</option>
              <option value="professional">Professional</option>
              <option value="academic">Academic</option>
              <option value="personal">Personal</option>
            </select>
          </div>
        )}
        {hasStatus && (
          <div>
            <label htmlFor="status" className="mb-1 block text-xs text-muted">Status</label>
            <select id="status" className={sel} value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">Any status</option>
              <option value="completed">Completed</option>
              <option value="ongoing">Ongoing</option>
              <option value="planned">Planned</option>
            </select>
          </div>
        )}
        <div>
          <label htmlFor="sort" className="mb-1 block text-xs text-muted">Sort by</label>
          <select id="sort" className={sel} value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
            <option value="featured">Featured first</option>
            <option value="newest">Newest</option>
            <option value="title">Title (A–Z)</option>
          </select>
        </div>
      </form>
      <div className="mb-4 flex items-center justify-between text-sm text-muted" aria-live="polite">
        <span>{results.length} of {projects.length} projects</span>
        {active && <button type="button" onClick={reset} className="text-accent underline underline-offset-4">Clear filters</button>}
      </div>
      {results.length === 0 ? (
        <Empty>No projects match your search. Try clearing a filter.</Empty>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => <li key={p.slug}><ProjectCard project={p} /></li>)}
        </ul>
      )}
    </div>
  );
}
