import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { getExperience, getProjects } from "@/lib/content";
import { Badge, Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Experience", description: "Professional experience in AI engineering, machine learning and data science.", alternates: { canonical: "/experience" } };

function List({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <div className="mt-4">
      <h4 className="mb-1 text-sm font-medium text-muted">{title}</h4>
      <ul className="list-disc space-y-1 pl-5">{items.map((i) => <li key={i}>{i}</li>)}</ul>
    </div>
  );
}

export default function Experience() {
  const experience = getExperience();
  const titles = new Map(getProjects().map((p) => [p.slug, p.title]));
  return (
    <>
      <PageHeader title="Professional experience" />
      <Container className="py-12">
        <ol className="relative space-y-8 border-l border-line pl-6 sm:pl-8">
          {experience.map((e) => {
            const hasDetail = e.overview || e.responsibilities.length || e.contributions.length || e.achievements.length || e.technologies.length || e.relatedProjects.length || e.details;
            return (
              <li key={e.id} className="relative">
                <span aria-hidden className="absolute -left-[31px] top-2 h-3 w-3 rounded-full border-2 border-accent bg-bg sm:-left-[39px]" />
                <h2 className="text-xl font-semibold">{e.title}</h2>
                <p className="text-muted">{e.company}{e.duration ? ` · ${e.duration}` : ""}</p>
                {e.overview && <p className="mt-3">{e.overview}</p>}
                {e.focusAreas.length > 0 && (
                  <>
                    <h3 className="mt-4 text-sm font-medium text-muted">Focus areas</h3>
                    <ul className="mt-2 flex flex-wrap gap-1.5">{e.focusAreas.map((f) => <li key={f}><Badge>{f}</Badge></li>)}</ul>
                  </>
                )}
                {hasDetail && (
                  <details className="mt-4 rounded-lg border border-line bg-surface p-4">
                    <summary className="flex items-center justify-between font-medium">Detailed description <ChevronDown size={16} aria-hidden /></summary>
                    <List title="Responsibilities" items={e.responsibilities} />
                    <List title="Major contributions" items={e.contributions} />
                    <List title="Verified achievements" items={e.achievements} />
                    {e.technologies.length > 0 && <div className="mt-4 flex flex-wrap gap-1.5">{e.technologies.map((t) => <Badge key={t}>{t}</Badge>)}</div>}
                    {e.details && <p className="mt-4">{e.details}</p>}
                    {e.relatedProjects.length > 0 && (
                      <div className="mt-4"><h4 className="mb-1 text-sm font-medium text-muted">Related projects</h4>
                        <ul className="space-y-1">{e.relatedProjects.map((s) => titles.has(s) && <li key={s}><Link className="text-accent underline underline-offset-4" href={`/projects/${s}`}>{titles.get(s)}</Link></li>)}</ul>
                      </div>
                    )}
                  </details>
                )}
              </li>
            );
          })}
        </ol>
      </Container>
    </>
  );
}
