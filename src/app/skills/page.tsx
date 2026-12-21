import type { Metadata } from "next";
import Link from "next/link";
import { getProjects, getSkills } from "@/lib/content";
import { Badge, Card, Container, Empty, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Skills", description: "Technical and professional skills across AI, machine learning, data science and analytics.", alternates: { canonical: "/skills" } };

export default function Skills() {
  const titles = new Map(getProjects().map((p) => [p.slug, p.title]));
  const groups = getSkills().filter((g) => g.items.length > 0);
  return (
    <>
      <PageHeader title="Skills" intro="Grouped by area, with links to the projects where each was applied." />
      <Container className="py-10">
        {groups.length === 0 ? <Empty>Skills are being added.</Empty> : (
          <div className="grid gap-5 md:grid-cols-2">
            {groups.map((g) => (
              <Card key={g.category}>
                <h2 className="text-lg font-semibold">{g.category}</h2>
                {g.description && <p className="mt-1 text-sm text-muted">{g.description}</p>}
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((i) => {
                    const linked = i.projects.filter((s) => titles.has(s));
                    return (
                      <li key={i.name}>
                        {linked.length ? (
                          <details className="rounded-lg border border-line bg-surface-2 px-2.5 py-1 text-xs">
                            <summary className="font-medium">{i.name} ({linked.length})</summary>
                            <ul className="mt-2 space-y-1">{linked.map((s) => <li key={s}><Link className="text-accent underline underline-offset-2" href={`/projects/${s}`}>{titles.get(s)}</Link></li>)}</ul>
                          </details>
                        ) : <Badge>{i.name}</Badge>}
                      </li>
                    );
                  })}
                </ul>
              </Card>
            ))}
          </div>
        )}
      </Container>
    </>
  );
}
