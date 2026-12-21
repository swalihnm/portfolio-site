import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/schema";
import { Badge } from "./ui";

export function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-line bg-surface p-5 transition-colors hover:border-accent/60">
      <div className="mb-3 flex flex-wrap gap-2">
        {p.featured && <Badge tone="accent">Featured</Badge>}
        {p.type && <Badge>{p.type[0].toUpperCase() + p.type.slice(1)}</Badge>}
        {p.status && <Badge>{p.status[0].toUpperCase() + p.status.slice(1)}</Badge>}
      </div>
      <h3 className="text-lg font-semibold leading-snug">
        <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link>
      </h3>
      <p className="mt-2 flex-1 text-sm text-muted">{p.summary}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {p.categories.map((c) => <Badge key={c}>{c}</Badge>)}
      </div>
      <ArrowUpRight size={18} aria-hidden className="absolute right-4 top-4 text-muted group-hover:text-accent" />
    </article>
  );
}
