import type { Project } from "./schema";

export type SortKey = "featured" | "newest" | "title";

export interface Filters {
  query: string;
  category: string;
  technology: string;
  type: string;
  status: string;
  sort: SortKey;
}

export function filterProjects(projects: Project[], f: Filters): Project[] {
  const q = f.query.trim().toLowerCase();
  const out = projects.filter((p) => {
    if (f.category && !p.categories.includes(f.category as never)) return false;
    if (f.technology && !p.technologies.includes(f.technology)) return false;
    if (f.type && p.type !== f.type) return false;
    if (f.status && p.status !== f.status) return false;
    if (!q) return true;
    const hay = [p.title, p.summary, ...p.categories, ...p.technologies].join(" ").toLowerCase();
    return q.split(/\s+/).every((t) => hay.includes(t));
  });
  const sorted = [...out];
  if (f.sort === "title") sorted.sort((a, b) => a.title.localeCompare(b.title));
  else if (f.sort === "newest") sorted.sort((a, b) => (b.date ?? "").localeCompare(a.date ?? "") || a.title.localeCompare(b.title));
  else sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title));
  return sorted;
}
