import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, MapPin, Send } from "lucide-react";
import { getEducation, getExperience, getProfile, getProjects, getResumes, getSkills } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";
import { Badge, ButtonLink, Card, Container, Section } from "@/components/ui";
import { ProjectCard } from "@/components/project-card";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import { ContactButtons } from "@/components/contact-links";

export default function Home() {
  const profile = getProfile();
  const projects = getProjects();
  const featured = projects.filter((p) => p.featured);
  const shown = (featured.length ? featured : projects).slice(0, 6);
  const experience = getExperience();
  const education = getEducation();
  const skills = getSkills().filter((s) => s.items.length > 0);
  const resumes = getResumes();
  const initials = profile.name.split(" ").map((w) => w[0]).slice(0, 2).join("");

  const sameAs = [profile.linkedin, profile.github].filter(Boolean);
  const person = {
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.positioning.join(", "),
    description: profile.intro,
    url: absoluteUrl("/"),
    address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
    ...(sameAs.length ? { sameAs } : {}),
    ...(profile.photo ? { image: absoluteUrl(profile.photo) } : {}),
  };

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfilePage", mainEntity: person }} />
      <section className="border-b border-line">
        <Container className="grid items-center gap-8 py-10 sm:py-20 md:grid-cols-[1fr_auto] md:gap-10">
          <Reveal>
            <div>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm text-muted">
                <span aria-hidden className="h-2 w-2 rounded-full bg-emerald-500" />{profile.availability}
              </p>
              <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">{profile.name}</h1>
              <p className="mt-3 text-xl text-accent sm:text-2xl">{profile.headline}</p>
              <p className="mt-5 max-w-2xl text-lg text-muted">{profile.intro}</p>
              <p className="mt-4 inline-flex items-center gap-2 text-sm text-muted"><MapPin size={16} aria-hidden />{profile.location}</p>
              <div className="mt-7 grid gap-3 sm:flex sm:flex-wrap">
                <ButtonLink href="/projects">View projects <ArrowRight size={16} aria-hidden /></ButtonLink>
                <ButtonLink href={resumes[0] ? `/resumes/${resumes[0].file}` : "/resume"} variant="secondary"><Download size={16} aria-hidden />Download resume</ButtonLink>
                <ButtonLink href="/contact" variant="secondary"><Send size={16} aria-hidden />Contact me</ButtonLink>
              </div>
              <div className="mt-5"><ContactButtons profile={{ ...profile, email: null, phone: null }} /></div>
            </div>
          </Reveal>
          <div className="order-first md:order-none">
            {profile.photo ? (
              <Image src={profile.photo} alt={`Portrait of ${profile.name}`} width={288} height={288} priority className="h-36 w-36 rounded-2xl border border-line object-cover object-top sm:h-56 sm:w-56 md:h-72 md:w-72" />
            ) : (
              <div role="img" aria-label={`${profile.name} monogram`} className="flex h-36 w-36 items-center justify-center rounded-2xl border border-line bg-surface-2 text-5xl font-semibold text-accent sm:h-56 sm:w-56 sm:text-6xl md:h-72 md:w-72">{initials}</div>
            )}
          </div>
        </Container>
      </section>

      <Section title="Experience" eyebrow="Career" action={<Link href="/experience" className="text-sm text-accent underline underline-offset-4">Full timeline</Link>}>
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {experience.map((e) => (
            <li key={e.id}><Card className="h-full"><p className="font-medium">{e.title}</p><p className="text-sm text-muted">{e.company}</p>{e.duration && <p className="mt-1 text-sm text-muted">{e.duration}</p>}</Card></li>
          ))}
        </ol>
      </Section>

      <Section title="Education" eyebrow="Background">
        {education.map((e) => (
          <Card key={e.degree}>
            <p className="font-medium">{e.degree}</p>
            {e.specialization && <p className="text-muted">Specialization: {e.specialization}</p>}
            {(e.university || e.graduationYear) && <p className="text-sm text-muted">{[e.university, e.graduationYear].filter(Boolean).join(" · ")}</p>}
          </Card>
        ))}
      </Section>

      {profile.achievements.length > 0 && (
        <Section title="Selected achievements" eyebrow="Verified results">
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {profile.achievements.map((a) => (
              <Card key={a.label}><dd className="text-3xl font-semibold text-accent">{a.value}</dd><dt className="mt-1 text-sm text-muted">{a.label}</dt></Card>
            ))}
          </dl>
        </Section>
      )}

      {skills.length > 0 && (
        <Section title="Core skills" eyebrow="Capabilities" action={<Link href="/skills" className="text-sm text-accent underline underline-offset-4">All skills</Link>}>
          <div className="grid gap-4 md:grid-cols-2">
            {skills.slice(0, 4).map((s) => (
              <Card key={s.category}>
                <h3 className="mb-3 font-medium">{s.category}</h3>
                <div className="flex flex-wrap gap-1.5">{s.items.map((i) => <Badge key={i.name}>{i.name}</Badge>)}</div>
              </Card>
            ))}
          </div>
        </Section>
      )}

      <Section title={featured.length ? "Featured projects" : "Selected projects"} eyebrow="Work" action={<Link href="/projects" className="text-sm text-accent underline underline-offset-4">All {projects.length} projects</Link>}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => <li key={p.slug}><ProjectCard project={p} /></li>)}
        </ul>
      </Section>

      <Section title="Let's talk">
        <Card className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="max-w-xl text-lg">Looking for an AI engineer or analytics professional who can connect business problems to working solutions? Get in touch.</p>
          <ButtonLink href="/contact">Contact me</ButtonLink>
        </Card>
      </Section>
    </>
  );
}
