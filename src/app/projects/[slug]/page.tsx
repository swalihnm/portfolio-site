/* eslint-disable @next/next/no-img-element -- gallery images are author-supplied at arbitrary sizes */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Info } from "lucide-react";
import { getProject, getProjects, getRelatedProjects } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";
import { Badge, Card, Container } from "@/components/ui";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { MetricsChart } from "@/components/metrics-chart";
import { ProjectCard } from "@/components/project-card";
import { JsonLd } from "@/components/json-ld";

type Params = { slug: string };

export const dynamicParams = false;
export const generateStaticParams = () => getProjects().map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return { title: p.title, description: p.summary, alternates: { canonical: `/projects/${p.slug}` }, openGraph: { title: p.title, description: p.summary, url: absoluteUrl(`/projects/${p.slug}`), type: "article" } };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="mt-10"><h2 className="mb-4 text-xl font-semibold">{title}</h2>{children}</section>;
}

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const related = getRelatedProjects(p);
  const o = p.overview;
  const overviewRows = o ? ([["Background", o.background], ["Problem statement", o.problem], ["Context", o.context], ["Existing challenges", o.challenges], ["Why it was needed", o.why]] as const).filter(([, v]) => v) : [];
  const meta = [["Type", p.type && cap(p.type)], ["Status", p.status && cap(p.status)], ["Duration", p.duration], ["My role", p.role]].filter(([, v]) => v) as [string, string][];
  const plotted = p.results?.chart ? p.results.metrics.filter((m) => typeof m.value === "number").map((m) => ({ label: m.label, value: m.value as number })) : [];
  const hasDetail = overviewRows.length || p.objectives.length || p.solution || p.architecture || p.methodology.length || p.challengesSolutions.length || p.results || p.contributions || p.gallery.length || p.future.length || p.limitations.length;

  return (
    <Container className="py-10">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CreativeWork", name: p.title, description: p.summary, url: absoluteUrl(`/projects/${p.slug}`), author: { "@type": "Person", name: "Abdulla Swalih N M" }, keywords: [...p.categories, ...p.technologies].join(", ") }} />
      <Link href="/projects" className="mb-6 inline-flex items-center gap-1 text-sm text-muted hover:text-fg"><ArrowLeft size={16} aria-hidden />All projects</Link>
      <article className="max-w-4xl">
        <header>
          <div className="mb-3 flex flex-wrap gap-2">{p.categories.map((c) => <Badge key={c} tone="accent">{c}</Badge>)}</div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{p.title}</h1>
          <p className="mt-3 text-lg text-muted">{p.summary}</p>
          {meta.length > 0 && (
            <dl className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {meta.map(([k, v]) => <Card key={k}><dt className="text-xs text-muted">{k}</dt><dd className="mt-1 font-medium">{v}</dd></Card>)}
            </dl>
          )}
        </header>

        {!hasDetail && (
          <div className="mt-8 flex gap-3 rounded-lg border border-line bg-surface-2 p-4 text-sm"><Info size={18} aria-hidden className="mt-0.5 shrink-0 text-accent" /><p>The full case study for this project is being prepared. Please get in touch via the <Link className="text-accent underline" href="/contact">contact page</Link> to discuss it.</p></div>
        )}

        {overviewRows.length > 0 && <Block title="Business problem"><dl className="space-y-4">{overviewRows.map(([k, v]) => <div key={k}><dt className="text-sm font-medium text-muted">{k}</dt><dd className="mt-1">{v}</dd></div>)}</dl></Block>}
        {p.objectives.length > 0 && <Block title="Objectives"><ul className="list-disc space-y-1 pl-5">{p.objectives.map((x) => <li key={x}>{x}</li>)}</ul></Block>}
        {p.solution && <Block title="Proposed solution"><p>{p.solution}</p></Block>}
        {p.architecture && <Block title="Technical architecture">{p.architecture.description && <p className="mb-4">{p.architecture.description}</p>}<ArchitectureDiagram steps={p.architecture.steps} /></Block>}
        {p.methodology.length > 0 && <Block title="Implementation methodology"><ol className="space-y-3">{p.methodology.map((m, i) => <li key={m.stage}><Card><p className="font-medium">{i + 1}. {m.stage}</p><p className="mt-1 text-muted">{m.description}</p></Card></li>)}</ol></Block>}
        {p.technologies.length > 0 && <Block title="Technologies used"><ul className="flex flex-wrap gap-2">{p.technologies.map((t) => <li key={t}><Badge>{t}</Badge></li>)}</ul></Block>}
        {p.challengesSolutions.length > 0 && <Block title="Challenges and solutions"><div className="space-y-3">{p.challengesSolutions.map((c) => <Card key={c.challenge}><p className="font-medium">{c.challenge}</p><p className="mt-1 text-muted">{c.solution}</p></Card>)}</div></Block>}
        {p.results && (
          <Block title="Results and achievements">
            {p.results.summary && <p className="mb-4">{p.results.summary}</p>}
            {p.results.metrics.length > 0 && <dl className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3">{p.results.metrics.map((m) => <Card key={m.label}><dd className="text-2xl font-semibold text-accent">{m.display}</dd><dt className="text-sm text-muted">{m.label}</dt>{m.note && <p className="mt-1 text-xs text-muted">{m.note}</p>}</Card>)}</dl>}
            {plotted.length > 1 && <div className="mt-6"><MetricsChart data={plotted} /></div>}
          </Block>
        )}
        {p.contributions && (p.contributions.mine.length > 0 || p.contributions.team.length > 0) && (
          <Block title="My contributions">
            <div className="grid gap-4 md:grid-cols-2">
              {p.contributions.mine.length > 0 && <Card><h3 className="mb-2 font-medium">Individually</h3><ul className="list-disc space-y-1 pl-5">{p.contributions.mine.map((x) => <li key={x}>{x}</li>)}</ul></Card>}
              {p.contributions.team.length > 0 && <Card><h3 className="mb-2 font-medium">Team</h3><ul className="list-disc space-y-1 pl-5">{p.contributions.team.map((x) => <li key={x}>{x}</li>)}</ul></Card>}
            </div>
          </Block>
        )}
        {p.gallery.length > 0 && (
          <Block title="Project gallery">
            <div className="grid gap-4 sm:grid-cols-2">
              {p.gallery.map((g) => (
                <figure key={g.src}>
                  {g.type === "video" ? <video controls preload="none" className="w-full rounded-lg border border-line" src={g.src} aria-label={g.alt} /> : <img src={g.src} alt={g.alt} loading="lazy" className="w-full rounded-lg border border-line" />}
                  {g.caption && <figcaption className="mt-2 text-sm text-muted">{g.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </Block>
        )}
        {p.resources.length > 0 && <Block title="Project resources"><ul className="flex flex-wrap gap-3">{p.resources.map((r) => <li key={r.url}><a className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-sm hover:bg-surface-2" href={r.url} target="_blank" rel="noopener noreferrer">{r.label}<ExternalLink size={14} aria-hidden /></a></li>)}</ul></Block>}
        {p.limitations.length > 0 && <Block title="Limitations"><ul className="list-disc space-y-1 pl-5">{p.limitations.map((x) => <li key={x}>{x}</li>)}</ul></Block>}
        {p.future.length > 0 && <Block title="Future improvements"><p className="mb-2 text-sm text-muted">Potential enhancements, not yet implemented.</p><ul className="list-disc space-y-1 pl-5">{p.future.map((x) => <li key={x}>{x}</li>)}</ul></Block>}
      </article>
      {related.length > 0 && (
        <section className="mt-16" aria-labelledby="related"><h2 id="related" className="mb-4 text-xl font-semibold">Related projects</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <li key={r.slug}><ProjectCard project={r} /></li>)}</ul>
        </section>
      )}
    </Container>
  );
}
