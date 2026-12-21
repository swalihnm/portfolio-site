import type { Metadata } from "next";
import { getEducation, getProfile } from "@/lib/content";
import { Card, Container, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = { title: "About", description: "Background, education and professional focus of Abdulla Swalih N M, AI engineer and data scientist based in Dubai.", alternates: { canonical: "/about" } };

export default function About() {
  const profile = getProfile();
  const education = getEducation();
  return (
    <>
      <PageHeader title="About" intro={profile.headline} />
      <Container className="py-12">
        <div className="max-w-3xl space-y-5 text-lg leading-relaxed">
          {profile.about.map((para, i) => <p key={i}>{para}</p>)}
        </div>
      </Container>
      <Section title="Education">
        <div className="grid gap-4 md:grid-cols-2">
          {education.map((e) => (
            <Card key={e.degree}>
              <h3 className="font-medium">{e.degree}</h3>
              {e.specialization && <p className="text-muted">Specialization: {e.specialization}</p>}
              {e.university && <p className="text-sm text-muted">{e.university}</p>}
              {e.graduationYear && <p className="text-sm text-muted">{e.graduationYear}</p>}
              {e.grade && <p className="text-sm text-muted">{e.grade}</p>}
            </Card>
          ))}
        </div>
      </Section>
      <Section title="Availability"><p className="text-lg">{profile.availability}. Based in {profile.location}.</p></Section>
    </>
  );
}
